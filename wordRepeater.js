function repeatStringNumTimes(string,times){
  let result=""
  if (times<=0){
    return result
  }
  for (let i=0;i<times;i++){
    result=result+string
  }
  return result
}