import Mock from 'mockjs'
import getParsingURL from './parsingUrl'
import headPortrait from '_static/Icon/headPortrait80.png'
let code = 200
let msg = '成功'
let caseIdData = null;
export const getCaseList = req => {
  if (!caseIdData) {
    caseIdData = Mock.mock({
    // 'name|min-max': array
    // 'name|count': array
    'array|9': [
      {
        title: '头疼 发烧头疼、发烧、呼吸困难、咳…头疼、发烧、呼吸困难、咳…',
        case_id: '@increment',
        name: '@cname',
        nation: '汉族',
        img: headPortrait,
        age: '@integer(20,50)'
      }
    ]
  })
}
  return {
    code,
    msg,
    data: caseIdData
  }
}



export const getInterrogationProblems = req => {
  let caseData = Mock.mock({
    'array|16': [
      {
        case: '@increment',
        title: '有没有@ctitle(5,10)'
      }
    ]
  })
  return {
    code,
    msg,
    data: caseData
  }
}
export const getTypeInquiry = req => {
  let caseData = Mock.mock({
    'array|20': [
      {
        case: '@increment',
        title: '有没有@ctitle(30)',
        checked: false
      }
    ]
  })
  return {
    code,
    msg,
    data: caseData
  }
}
export const getSearchDiagnosis = req => {
  let serach = getParsingURL(req.url).serach
  let caseData = Mock.mock({
    'array|15-20': [
      {
        case: '@increment',
        title: `${serach}@ctitle(1)`
      }
    ]
  })
  return {
    code,
    msg,
    data: caseData
  }
}
// export const getTreatData = req => {
//   let treatData = Mock.mock({
//     'array|15':
//   })
// }
