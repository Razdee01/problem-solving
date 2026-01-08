const pingPong = () => {
  for (let i = 1; i <= 20; i++) {
    
    let result = "";

    if (i % 3 == 0) {
      result += "ping";
    }
    if (i % 5 == 0) {
      
      result += "pong";
    }

    if (result == "") {
      console.log(i); 
    } else {
      console.log(result); 
    }
  }
};

pingPong();
