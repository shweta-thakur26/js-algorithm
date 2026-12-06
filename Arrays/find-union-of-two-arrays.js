function findUnion(arr1, arr2) {
    return [...new Set([...arr1, ...arr2])];
}

const arr1 = [1, 2, 3, 4, 5];
const arr2 = [3, 4, 5, 6, 7];

console.log(findUnion(arr1, arr2));