const divide = (arr, target) => {
    let n=arr.length;
    let temp=[];
    let ans=[];
    let sum=0;

    for(let i=0;i<n;i++){
        sum+=arr[i];

        if(sum>target){
            ans.push(temp);
            temp=[];
            sum=arr[i];
        }

        temp.push(arr[i]);
    }

    if(temp.length>0) ans.push(temp);

    return ans;
};

const arr=prompt("Enter array: ").trim().split(/\s+/).map(Number);
const n=Number(prompt("Enter n: "));

alert(JSON.stringify(divide(arr,n)));