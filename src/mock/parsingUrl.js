export default (urls) => {
  let theRequest = {}
  if (urls.indexOf('?') !== -1) {
    let str = urls.split('?')
    let strs = str[1].split('&')
    for (let i = 0; i < strs.length; i++) {
      theRequest[strs[i].split('=')[0]] = decodeURI(strs[i].split('=')[1])
    }
    return theRequest
  }
}
