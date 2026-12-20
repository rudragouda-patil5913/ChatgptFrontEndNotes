// const p1 = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     reject("p1");
//   }, 3000);
// });

// const p2 = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     reject("p2");
//   }, 5000);
// });

// const p3 = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     reject("p3");
//   }, 1000);
// });

// function promiseAll(input) {
//   const output = new Array(input.length);
//   let prCount = 0;
//   return new Promise((resolve, reject) => {
//     for (let i = 0; i < input.length; i++) {
//       Promise.resolve(input[i])
//         .then((data) => {
//           prCount++;
//           output[i] = data;
//           if (input.length === prCount) {
//             resolve(output);
//           }
//         })
//         .catch((err) => {
//           reject(err);
//         });
//     }
//   });
// }

// function promiseAllSettled(input) {
//   const output = new Array(input.length);
//   let prCount = 0;
//   return new Promise((resolve) => {
//     for (let i = 0; i < input.length; i++) {
//       Promise.resolve(input[i])
//         .then((data) => {
//           output[i] = {
//             status: "fulfilled",
//             value: data,
//           };
//         })
//         .catch((err) => {
//           output[i] = {
//             status: "rejected",
//             value: err,
//           };
//         })
//         .finally(() => {
//           prCount++;
//           if (prCount == input.length) {
//             resolve(output);
//           }
//         });
//     }
//   });
// }

// function promiseRace(input) {
//   return new Promise((resolve, reject) => {
//     for (let i = 0; i < input.length; i++) {
//       Promise.resolve(input[i])
//         .then((data) => {
//           resolve(data);
//         })
//         .catch((err) => {
//           reject(err);
//         });
//     }
//   });
// }

// function promiseAny(input) {
//   let prCount = 0;
//   let output = new Array(input.length);
//   return new Promise((resolve, reject) => {
//     for (let i = 0; i < input.length; i++) {
//       Promise.resolve(input[i])
//         .then((data) => {
//           resolve(data);
//         })
//         .catch((err) => {
//           prCount++;
//           output[i] = err;
//           if (prCount == input.length) {
//             reject(new AggregateError(output, "All Promises were rejected"));
//           }
//         });
//     }
//   });
// }

// Promise.any([p1, p2, p3])
//   .then((data) => {
//     console.log(data);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// promiseAny([p1, p2, p3])
//   .then((data) => {
//     console.log(data);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

Array.prototype.myConcat = function (...args) {
  let output = [];
  for (let i = 0; i < this.length; i++) {
    output.push(this[i]);
  }
  for (let i = 0; i < args.length; i++) {
    let value = args[i];
    if (Array.isArray(value)) {
      for (let j = 0; j < value.length; j++) {
        output.push(value[j]);
      }
    } else {
      output.push(value);
    }
  }
  return output;
};

const arr = [1, 2, 3];
console.log(arr.myConcat(4, [5, 6], 7, 8));
