import copy
import json
import tempfile
import unittest
from pathlib import Path
from sample_composer import digest
from review_candidate import check_review, COLOR_CHECKS


class CandidateColorReviewTests(unittest.TestCase):
    def setUp(self):
        self.temp=tempfile.TemporaryDirectory();self.addCleanup(self.temp.cleanup)
        self.root=Path(self.temp.name)
        self.source=self.root/'source.png';self.source.write_bytes(b'fixture-source')
        self.manifest=self.root/'manifest.json'
        self.manifest.write_text(json.dumps({'rows':[{'file':'source.png','sha256':digest(self.source)}]}))
        self.preview=self.root/'preview.png';self.preview.write_bytes(b'fixture-render')
        self.record={'mechanical_check':'pass','manifest_sha256':digest(self.manifest),'output_sha256':digest(self.preview)}
        self.preview.with_suffix('.composition.json').write_text(json.dumps(self.record))
        self.review={'manifest_sha256':digest(self.manifest),'preview_sha256':digest(self.preview),
                     **{k:{'status':'pass','observation':'Synthetic review fixture'} for k in COLOR_CHECKS}}

    def set_foreground_roles(self, *roles, package_modules=None):
        source = self.root / 'foreground.png'
        source.write_bytes(b'fixture-foreground')
        manifest = json.loads(self.manifest.read_text())
        if package_modules is not None:
            manifest['package_modules'] = package_modules
        manifest['foregrounds'] = [
            {'role': role, 'file': source.name, 'sha256': digest(source)} for role in roles
        ]
        self.manifest.write_text(json.dumps(manifest))
        manifest_hash = digest(self.manifest)
        self.record['manifest_sha256'] = manifest_hash
        self.review['manifest_sha256'] = manifest_hash
        self.preview.with_suffix('.composition.json').write_text(json.dumps(self.record))

    def test_geometry_pass_does_not_replace_color_review(self):
        with self.assertRaisesRegex(ValueError,'missing or stale'):check_review(self.manifest,self.preview,{})

    def test_missing_or_failed_color_check_rejects_candidate(self):
        for key in COLOR_CHECKS:
            for status in ('pending','revise'):
                data=copy.deepcopy(self.review);data[key]['status']=status
                with self.assertRaisesRegex(ValueError,key):check_review(self.manifest,self.preview,data)

    def test_preview_or_manifest_replacement_invalidates_review(self):
        for key in ('manifest_sha256','preview_sha256'):
            data=copy.deepcopy(self.review);data[key]='stale'
            with self.assertRaisesRegex(ValueError,'stale'):check_review(self.manifest,self.preview,data)

    def test_source_changed_after_review_is_detected(self):
        self.source.write_bytes(b'changed')
        with self.assertRaisesRegex(ValueError,'source changed'):check_review(self.manifest,self.preview,self.review)

    def test_tonal_design_needs_no_special_permission_but_all_reviews(self):
        self.assertEqual(check_review(self.manifest,self.preview,self.review)['candidate_status'],'reviewed')
        self.review['visual_variety']['status']='revise'
        with self.assertRaisesRegex(ValueError,'visual_variety'):check_review(self.manifest,self.preview,self.review)

    def test_more_hues_cannot_override_failed_coherence(self):
        self.review['palette_mode']='multi_hue'
        self.review['palette_coherence']['status']='revise'
        with self.assertRaisesRegex(ValueError,'palette_coherence'):check_review(self.manifest,self.preview,self.review)

    def test_old_hue_pass_is_not_new_balanced_review(self):
        self.review.pop('palette_coherence');self.review.pop('visual_variety')
        self.review['hue_separation']={'status':'pass','observation':'Old different-hue approval'}
        with self.assertRaisesRegex(ValueError,'palette_coherence'):check_review(self.manifest,self.preview,self.review)

    def test_each_rendered_card_role_including_selected_needs_review(self):
        roles = ('package.card', 'package.card-selected', 'blind.prize-card', 'task.card')
        self.set_foreground_roles(*roles, 'task.button')
        with self.assertRaisesRegex(ValueError, r'card_surface_visibility\.blind\.prize-card'):
            check_review(self.manifest, self.preview, self.review)
        surfaces = {role: {'status': 'pass', 'observation': 'Synthetic surface review'} for role in roles}
        self.review['card_surface_visibility'] = surfaces
        self.review['component_design'] = {
            role: {'status': 'pass', 'observation': 'Synthetic component review'}
            for role in (*roles, 'task.button')
        }
        self.assertEqual(check_review(self.manifest, self.preview, self.review)['candidate_status'], 'reviewed')
        for entry in ({'status': 'revise', 'observation': 'Low contrast'},
                      {'status': 'pass', 'observation': '   '}):
            surfaces['package.card-selected'] = entry
            with self.assertRaisesRegex(ValueError, r'card_surface_visibility\.package\.card-selected'):
                check_review(self.manifest, self.preview, self.review)

    def test_visible_component_roles_need_design_review_without_importing_other_roles(self):
        self.set_foreground_roles('task.button', 'module.title', 'decoration', 'text')
        with self.assertRaisesRegex(ValueError, r'component_design\.module\.title'):
            check_review(self.manifest, self.preview, self.review)

        self.review['component_design'] = {
            'module.title': {'status': 'pass', 'observation': 'Custom letter structure remains visible.'},
            'task.button': {'status': 'revise', 'observation': 'Source details are obscured in the preview.'},
        }
        with self.assertRaisesRegex(ValueError, r'component_design\.task\.button'):
            check_review(self.manifest, self.preview, self.review)

        button = self.review['component_design']['task.button']
        button.update(status='pass', observation='  ')
        with self.assertRaisesRegex(ValueError, r'component_design\.task\.button'):
            check_review(self.manifest, self.preview, self.review)

        button['observation'] = 'Its distinct shape remains visible at actual size.'
        self.assertEqual(check_review(self.manifest, self.preview, self.review)['candidate_status'], 'reviewed')

    def test_blind_contact_and_shadow_are_reviewed_on_actual_candidate(self):
        self.set_foreground_roles('blind.art', 'blind.button')
        with self.assertRaisesRegex(ValueError, r'blind_grounding\.visible_contact'):
            check_review(self.manifest, self.preview, self.review)

        self.review['blind_grounding'] = {
            'visible_contact': {'status': 'pass', 'observation': 'Both visible pads meet the ground.'}
        }
        with self.assertRaisesRegex(ValueError, r'blind_grounding\.shadow_fit'):
            check_review(self.manifest, self.preview, self.review)

        grounding = self.review['blind_grounding']
        grounding['shadow_fit'] = {'status': 'revise', 'observation': 'The cast shadow is detached.'}
        with self.assertRaisesRegex(ValueError, r'blind_grounding\.shadow_fit'):
            check_review(self.manifest, self.preview, self.review)

        grounding['shadow_fit'] = {'status': 'pass', 'observation': 'Short contact shadow in diffuse light.'}
        self.review['component_design'] = {
            role: {'status': 'pass', 'observation': 'Synthetic component review'}
            for role in ('blind.art', 'blind.button')
        }
        self.assertEqual(check_review(self.manifest, self.preview, self.review)['candidate_status'], 'reviewed')
        grounding['visible_contact']['status'] = 'revise'
        with self.assertRaisesRegex(ValueError, r'blind_grounding\.visible_contact'):
            check_review(self.manifest, self.preview, self.review)

    def test_candidate_with_package_requires_a_verified_slot(self):
        self.set_foreground_roles('package.card', package_modules={'pkg': {'count': 1}})
        with self.assertRaisesRegex(ValueError, 'verified design_rect'):
            check_review(self.manifest, self.preview, self.review)

    def test_color_coherence_and_kv_fit_do_not_replace_palette_execution(self):
        self.review.pop('palette_execution')
        with self.assertRaisesRegex(ValueError, 'palette_execution'):
            check_review(self.manifest, self.preview, self.review)

    def test_complete_review_binds_exact_output(self):
        result=check_review(self.manifest,self.preview,self.review)
        self.assertEqual(result['preview_sha256'],digest(self.preview))

if __name__=='__main__':unittest.main()
