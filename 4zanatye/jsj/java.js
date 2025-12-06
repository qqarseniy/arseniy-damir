let array =[]
for (let i = 0; i<=2; i++){
	if(i==1){
		array[i] = prompt("Действие");
	} else{
		array[i] = prompt("Какое число?");
	}
}
let result;
if (array[1] =='+'){
	result = parseInt(array[0])  + parseInt(array[2]);
}
if (array[1] == '-'){
	result = parseInt(array[0])  - parseInt(array[2]);
}
if (array[1] == '/'){
	result = parseInt(array[0])  / parseInt(array[2]);
}
if (array[1] == '*'){
	result = parseInt(array[0])  * parseInt(array[2]);
}
alert(result);