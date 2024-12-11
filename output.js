
// let loginFlag=true

// let myPromis=new Promise((resolve,reject)=>{

//     setTimeout(()=>{
//         console.log("login check!");

//         if(loginFlag){
//             resolve()
//         }else{
//             reject()
//         }
//     }, 3000)
// })

// function success(){
//     console.log("success")
// }

// function error(){
//     console.log("error")
// }

// myPromis
//     .then(success)
//     .catch(error)

// $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$
let fetchData=()=>{
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log('fetching data completed')
            resolve({id:1,message:'fetching data completed'})
        },2000)
    })
}

const parseData=(data)=>{
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let parsedOutput=`parsed data for id ${data.id} and with the message: ${data.message}`
            resolve({parsed:parsedOutput})
        },2000)
    })
}

const showData=(response)=>{
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log(response.parsed)
            resolve(response)
        },2000)
    })
}

fetchData()
    .then(parseData)
    .then(showData)