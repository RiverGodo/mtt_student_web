import Mock from 'mockjs'
import { login, logout, getUserInfo } from './login'
import { getCaseList, getInterrogationProblems, getTypeInquiry, getSearchDiagnosis } from './data'

// 登录相关和获取用户信息
// Mock.mock(/\/yuanlogin/, login)
// Mock.mock(/\/get_info/, getUserInfo)
Mock.mock(/\/logout/, logout)
// Mock.mock(/\/get_case_list/, getCaseList)
// Mock.mock(/\/get_interrogation_problem/, getInterrogationProblems)
Mock.mock(/\/get_type_inquiry/, getTypeInquiry)
// Mock.mock(/\/get_search_diagnosis/, getSearchDiagnosis)
export default Mock
