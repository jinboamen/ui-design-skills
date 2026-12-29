export const localAvatar = login => `./assets/avatars/${encodeURIComponent(login)}.png`
export const githubAvatar = login => `https://github.com/${encodeURIComponent(login)}.png?size=96`

// Called only for failed avatar images. Never put initials under a loading image.
export function avatarFailed(image) {
  const {login} = image.dataset
  if (!login || !image.parentElement) return
  const remote = githubAvatar(login)
  if (image.src !== remote) {
    image.src = remote
    return
  }
  image.parentElement.textContent = login.toLowerCase()==='jinboamen' ? 'JB' : login.slice(0,2).toUpperCase()
}
