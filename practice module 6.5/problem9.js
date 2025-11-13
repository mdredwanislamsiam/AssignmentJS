

const savings = (payment, cost) => {
    if (!Array.isArray(payment) || typeof cost !== "number") {
        console.log("invalid input"); 
        return; 
    }

    let left_after_tax = 0; 
    for (let i = 0; i < payment.length; i++){
        if (payment[i] >= 3000) {
            left_after_tax += payment[i] * 0.8; 
        }
        else {
            left_after_tax += payment[i]; 
        }
    }
    if (left_after_tax < cost) {
        console.log("earn more"); 
    }
    else {
        console.log(left_after_tax - cost); 
    }
    
}

savings([1000, 2000, 2500], 5000); 