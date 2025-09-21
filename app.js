        var arr = [3,4,3,6,8,3,7,3,6]
        num = 0
        var r;
        r = + prompt("Enter any number: ")
        
        for(var i = 0;i<arr.length;i++ ){
            if(arr[i]==r){
                num++

            }
        }


    if (num == 0){
        console.log("This number is not correct")
    }
    else(

        console.log(r, "is repeated ", num ," times" )
    )
