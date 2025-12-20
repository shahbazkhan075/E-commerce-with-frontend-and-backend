// const pattern=(n)=>{
//     for(let i=1;i<=n;i++)
//     {
//         let row="";
//         for(let j=n;j>=i;j--)
//         {
//             row+="*";

//         }
//         console.log(row);
        

//     }
// }
// let n=5;
// pattern(n)


// for(let i=1;i<3;i++){
//     setTimeout(()=>{
//         console.log(i);
//     },0)
// }



// Find and print the longest string in the array

// let str = ['riya', 'sahhghgbaj', 'shiwama', 'sah'];
// let max = '';

// for (const s of str) {
//     if (s.length > max.length) {
//         max = s;
//     }
// }

// console.log(max);


// -------------------  Reverse array


// let arr=[1,2,3,4,5]
// let newArr=[]
// for(let i=arr.length-1;i>=0;i--){
//     newArr[newArr.length]=arr[i]
// }
// console.log(newArr);



// ---------------------------- frequncy of charector in string

// let str='aabbccddccaac'
// const freq={}

// for(let i=0;i<str.length;i++){
//     let ch=str[i]
//     if(!freq[ch]){
//         freq[ch]=1
//     }else{
//         freq[ch]++
//     }
// }
// console.log(freq);


// ---------------------- check array is sorted or not ----------------

// let arr=[1,2,3,4,5]
// for(let i=0;i<arr.length-1;i++){
//     if(arr[i]>arr[i+1]){
//         console.log(false);
//         break;
//     }
//     console.log(true);
//     break;
// }


// -------------------- remove duplicate from an array --------------------

// let arr=[1,1,2,2,3,3,4,4,5,1]
// let res=[]
// for(let i=0;i<arr.length-1;i++){
//     let f=false;
//     for(let j=0;j<res.length;j++){
//         if(arr[i]===res[j]){
//             f=true
//         }
//     }
//     if(!f){
//         res[res.length]=arr[i]
//     }
// }
// console.log(res);



// ------------------------- find first non repeating charector----------

