function Bike(price, max_speed) {
    this.price = price;
    this.max_speed = max_speed;
    this.miles = 0;

    this.displayInfo = function() {
        console.log("Price: " + this.price + 
                    ", Max Speed: " + this.max_speed + 
                    ", Miles: " + this.miles);
    };

    this.drive = function() {
        console.log("Driving");
        this.miles += 10;
    };

    this.reverse = function() {
        console.log("Reversing");
        this.miles -= 5;
        if (this.miles < 0) {
            this.miles = 0; 
        }
    };
}

var bike1 = new Bike(15000, "70mph");
var bike2 = new Bike(20000, "100mph");
var bike3 = new Bike(17000, "80mph");

bike1.drive();
bike1.drive();
bike1.drive();
bike1.reverse();
bike1.displayInfo();

bike2.drive();
bike2.drive();
bike2.reverse();
bike2.reverse();
bike2.displayInfo();

bike3.reverse();
bike3.reverse();
bike3.reverse();
bike3.displayInfo();
