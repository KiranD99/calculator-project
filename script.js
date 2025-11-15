function press(value) {
document.getElementById("input_text").value+=value;
}
function clearDisplay() {
    document.getElementById("input_text").value="";
}

function tokenize(expression) {
    let tokens=[]
    let number= "";
    for(let char of expression){
        if("+-*/".includes(char)){
            tokens.push(number);
            tokens.push(char);
            number="";
        }else{
            number+=char;
        }
    }
    tokens.push(number);
    return tokens;
}

function divisionProcess(tokens){
    for(let i=0;i<tokens.length;i++){
        if(tokens[i]==="/"){
            let left=Number(tokens[i-1]);
            let right=Number(tokens[i+1]);
            let result=left/right;
            tokens.splice(i-1, 3, result.toString())
            i=i-1;
        }
    }
    return tokens;
}

function multiplicationProcess(tokens){
    for(let i=0;i<tokens.length;i++){
        if(tokens[i]==="*"){
            let left = Number(tokens[i-1]);
            let right=Number(tokens[i+1]);
            let result=left*right;
            tokens.splice(i-1, 3, result.toString());
            i=i-1;
        }
    }
    return tokens;
}

function additionSubtractionProcess(tokens){
    let result = Number(tokens[0]);
    for(let i=1;i<tokens.length;i+=2){
        let opera = tokens[i];
        let num = Number(tokens[i+1]);
        if(opera==="+"){
            result+=num;
        }else if(opera==="-"){
            result-=num;
        }
            
    }
    return result;
}

function calculate() {
    let display=document.getElementById("input_text");
    let exp = display.value;
    let tokens=tokenize(exp);
    tokens=divisionProcess(tokens);
    tokens=multiplicationProcess(tokens);
    let finalResult=additionSubtractionProcess(tokens);;
    input_text.value=finalResult;
}