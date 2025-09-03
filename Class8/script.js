// // console.log("khao ma ksm")

// // //program
// // /*
// // ####
// // ####
// // ####
// // ####
// // */
// // for(let i=0 ; i<=3; i++){
// //     let ans = "";
// //     for(let j=0 ; j<=3; j++){
// //    ans +="0"
// // }
// //  console.log(ans)
// // }

// // //  0
// // //  11
// // //  222
// // //  3333

// for(let i=0 ; i<=3; i++)
//     {
//         let ans = "";
//         for(let j=0 ; j<=i; j++){
//             ans +=i
//         }
//         console.log(ans)

// }

// // for(let i=0 ; i<=3; i++)
// //     {
// //         let ans = "";
// //         for(let j=0 ; j<=i; j++){
// //             ans +="*"
// //         }
// //         console.log(ans)

// // }

// /*
// +++++
// ++++
// +++
// ++
// +
// */

// for(let i=5; i>0; i--)
//     {
//         let ans = "";
//         for(let j=0 ; j<i; j++){
//             ans += "+"
//         }
//         console.log(ans)

// }

// /*
// +++++
// ++++
// +++
// ++
// +
// */

// // for(let i=0; i<=4; i++)
// //     {
// //         let ans = "";
// //         for(let j=0; j<=4-i; j++){
// //             ans += "+"
// //         }
// //         console.log(ans)

// // }
// // /*
// // 12345
// // 1234
// // 123
// // 12
// // 1
// // */

// for(let i=1; i<=5; i++)
//     {
//         let ans = "";
//         for(let j=1; j<=6-i; j++){
//             ans +=  j
//         }
//         console.log(ans)

// }

// for(let i=1; i<5; i++)
//     {  let ans = "";
//          let sp =""
// for( let sp1=0; sp1<i; sp1++){
//     sp += " ";
// }
//         for(let j=0; j<6-i; j++){
//             ans = ans+(5-i-j) ;
//         }
//         console.log(sp+ans)

// }

// for(let i=1; i<=5; i++)
//     {
//         let ans = "";
//         let sp =" "
//         for( let sp1=1; sp1<6-i; sp1++){
//         sp += " ";
//         }
//         for(let j=1; j<=2*i-1 ; j++){
//             ans += "+"
//         }
//          console.log(sp+ans)
//     }

//     for(let i=1; i<=5; i++)
//     {
//         let ans = "";
//         let sp =" "
//         for( let sp1=1; sp1<6-i; sp1++){
//         sp += " ";
//         }
//         for(let j=1; j<=i ; j++){
//             ans += "+"+" "
//         }
//          console.log(sp+ans)
//     }

//      for(let i=1; i<=5; i++)
//     {
//         let ans = "";
//         let sp =" ";

//         for( let sp1=1; sp1<6-i; sp1++){
//         sp += " ";
//         }
//         for(let j=1; j<=i ; j++){

//                 ans += "+"+" "

//         }

//      for(let i=1; i<=4; i++)
// {
//     let ans = "";

//     for(let j=1; j<=4 ; j++){

//         if((i==1)|| (j==1)|| (j==4)|| (i==4)){
//             ans += "+";
//         }
//         else{
//             ans+=" "
//         }
//     }
//        console.log(ans)

//     }

// for (let i = 1; i <= 4; i++) {
//   let ans = "";
//   let sp = "";
//   for (let sp1 = 1; sp1 <= 5 - i; sp1++) {
//     sp += " ";
//   }
//   let sp2 = "";

//   for (let j = 1; j <= 2 * i - 1; j++) {
//     if (j == 1 || j == 2 * i - 1 ||i==4) ans += "+";
//     else {
//       sp2 = " ";
//       ans += sp2;
//     }
//   }
//   console.log(sp + ans);
// }

// let arr = [2,15,20,22]
// let singleitem = arr.find((item)=> item*1==15);
// console.log(singleitem)