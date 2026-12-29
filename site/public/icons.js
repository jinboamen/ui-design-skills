const paths={
 all:'<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
 web:'<rect x="2.5" y="4" width="19" height="16" rx="2.5"/><path d="M3 9h18M9 10v10"/>',
 activity:'<path d="M4 13Q10 12 11.5 4Q13 12 19 13Q13 14 11.5 22Q10 14 4 13ZM19 2v5m-2.5-2.5h5"/>',
 asset:'<path d="m12 2 10 6-10 6L2 8zM2 12l10 6 10-6M2 16l10 6 10-6"/>',
 delivery:'<path d="M6 4.5H5A2 2 0 0 0 3 7v12a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-1.5M8 13l3 3 5-6"/><rect x="8" y="2" width="8" height="5" rx="1.5"/>',
 tool:'<path d="M14.5 4a6 6 0 0 0-6.7 7.8L2.9 17a2.8 2.8 0 1 0 4.1 4l5-5.4a6.5 6.5 0 0 0 8.3-8l-4.1 4-4-4 3.6-3.8z"/>',
 fold:'<rect x="2" y="4" width="20" height="16" rx="2.5"/><path d="M9 4v16m8-11-3 3 3 3"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
 copy:'<rect x="8.4" y="8.4" width="12.6" height="12.6" rx="2.5"/><path d="M15.6 5.3A2.4 2.4 0 0 0 13 3H5.5A2.5 2.5 0 0 0 3 5.5V13a2.5 2.5 0 0 0 2.5 2.5"/>',
 save:'<path d="M3.5 15v3a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-3M12 3v12m-5-5 5 5 5-5"/>',
 guide:'<path d="M12 6.5Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1.5Zm0 0V20"/>',
 github:'<path stroke="none" fill="currentColor" d="M12 .9C5.7.9.7 5.9.7 12.2c0 5 3.24 9.2 7.74 10.7.56.1.77-.25.77-.55v-2.1c-3.14.7-3.8-1.35-3.8-1.35-.52-1.3-1.26-1.65-1.26-1.65-1.03-.7.08-.7.08-.7 1.13.09 1.73 1.17 1.73 1.17 1 1.74 2.63 1.24 3.28.94.1-.74.4-1.24.72-1.53-2.5-.28-5.14-1.25-5.14-5.58 0-1.24.45-2.24 1.17-3.04-.13-.28-.52-1.43.11-3 0 0 .95-.31 3.1 1.15a10.75 10.75 0 0 1 5.66 0c2.16-1.46 3.1-1.15 3.1-1.15.63 1.57.24 2.72.11 3 .74.8 1.17 1.8 1.17 3.04 0 4.34-2.64 5.3-5.16 5.58.41.35.77 1.04.77 2.1v3.12c0 .3.2.65.78.55a11.32 11.32 0 0 0 7.73-10.7C23.35 5.9 18.3.9 12 .9Z"/>',
 ne:'<path d="M5.5 18.5 18 6M6 6h12v12"/>',right:'<path d="M4 12h16m-7-7 7 7-7 7"/>',back:'<path d="M20 12H4m7-7-7 7 7 7"/>',
 ask:'<circle cx="12" cy="12" r="9.5"/><path d="M9.4 9.6a2.6 2.6 0 1 1 4.1 2.2Q12 12.7 12 14m0 3h.01"/>',
 close:'<path d="m6 6 12 12m0-12L6 18"/>', yes:'<path d="m4 12 5 5L20 6"/>',
 monitor:'<rect x="2" y="3" width="20" height="14" rx="2.5"/><path d="M12 17v4m-5 0h10"/>',
 folder:'<path d="M3 7a2 2 0 0 1 2-2h4l3 3h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
 file:'<path d="M4.5 5a2 2 0 0 1 2-2H14l5.5 6v10a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2ZM14 3v6h5m-11 4h7m-7 4h5"/>',
 link:'<path d="m9 14 6-6m-5 0 3-3a4.5 4.5 0 1 1 6 6l-3 3m-2 1-3 3a4.5 4.5 0 1 1-6-6l3-3"/>',
 down:'<path d="m6 9 6 6 6-6"/>', prompt:'<path d="m3 5 7 7-7 7m10 0h8"/>',
 info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 11v5m0-9v.1"/>'
};
export const icon=(n,size=18)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${paths[n]}</svg>`;
export const glyphs=['all','web','activity','asset','delivery','tool'];
const mark='<svg class="mark" viewBox="0 0 40 40" width="32" height="32" aria-hidden="true" fill="currentColor"><path d="M2 12 20 2l18 10-18 10L2 12Z"/><path opacity=".74" d="m2 20 5.05-2.8L20 24.4l12.95-7.2L38 20 20 30Z"/><path opacity=".43" d="M2 28 7 25.2l13 7.2 13-7.2 5 2.8-18 10Z"/></svg>';
export const brand=mark+'<span><strong>UI Design Skills</strong><small>开源 AI 设计技能库</small></span>';

export const sun='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="4.4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.3 4.3l2 2m11.4 11.4 2 2m0-15.4-2 2M6.3 17.7l-2 2"/></svg>',
 moon='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M20.9 14.1A9.34 9.34 0 0 1 9.9 3.1a9.2 9.2 0 1 0 11 11Z"/></svg>';
