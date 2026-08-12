// User authentication function with security issues
function authenticateUser(username, password) {
    // Security Issue: Hardcoded credentials
    const adminUser = "admin";
    const adminPass = "password123";
    
    // Security Issue: Using eval (code injection risk)
    const query = "SELECT * FROM users WHERE username='" + username + "'";
    eval(query);
    
    // Security Issue: Weak comparison
    if (username == adminUser && password == adminPass) {
        // Security Issue: Storing sensitive data in localStorage
        localStorage.setItem('userToken', password);
        return true;
    }
    
    return false;
}

// Performance Issue: Inefficient loop
function processLargeArray(arr) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length; j++) {
            result.push(arr[i] + arr[j]);
        }
    }
    return result;
}

// Code Quality Issue: Unused variable
function calculateTotal(items) {
    let tax = 0.08;
    let discount = 0.10;  // Never used
    let total = 0;
    
    for (let item of items) {
        total += item.price;
    }
    
    return total * (1 + tax);
}

module.exports = { authenticateUser, processLargeArray, calculateTotal };
