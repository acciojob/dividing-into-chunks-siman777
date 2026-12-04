const arr = [1, 2, 3, 4, 1, 0, 2, 2];

const divide = (arr, target) => {
  let n=arr.length;
	let temp=[];
	let ans=[];
	let sum=0;

	for(let i=0;i<n;i++){
		sum+=arr[i];
		while(sum>target){
			ans.push(temp);
			temp=[];
			sum=arr[i];
		}
		temp.push(arr[i]);
	}
	if(temp.length>0) ans.push(temp);
	return ans;
};

const n = prompt("Enter n: ");
alert(JSON.stringify(divide(arr, n)));
