const year = 2026; 

const leap_year = (n) => {
    if (n % 4 == 0) {
        console.log("Yes, it's a Leap Year!"); 
    }
    else {
        console.log("No, it's not a Leap Year!"); 
    }
}

leap_year(year)