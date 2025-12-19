class Trip {
    constructor(name, date, kilometers) {
        this.name = name;
        this.date = date;
        this.kilometers = kilometers;
    }
}

class Car {
    constructor(company, model) {
        this.company = company;
        this.model = model;
        this.isAvailable = true;
        this.totalKilometers = 0;
        this.trips = [];
    }

    calculateTotalKilometers() {
        let sum = 0;
        for (let i = 0; i < this.trips.length; i++) {
            sum += this.trips[i].kilometers;
        }
        this.totalKilometers = sum;
    }

    addTrip(trip) {
        this.trips.push(trip);
        this.calculateTotalKilometers();
    }
}

class RentalCompany {
    constructor(name) {
        this.name = name;
        this.cars = [];
    }

    addCar(car) {
        this.cars.push(car);
    }

    getCarWithMostKilometers() {
        if (this.cars.length === 0) return null;
        let maxCar = this.cars[0];
        for (let i = 1; i < this.cars.length; i++) {
            if (this.cars[i].totalKilometers > maxCar.totalKilometers) {
                maxCar = this.cars[i];
            }
        }
        return maxCar;
    }

    printAvailableCars() {
        for (let i = 0; i < this.cars.length; i++) {
            if (this.cars[i].isAvailable) {
                console.log(this.cars[i]);
            }
        }
    }

    addTripToCar(modelName, trip) {
        for (let i = 0; i < this.cars.length; i++) {
            if (this.cars[i].model === modelName) {
                this.cars[i].addTrip(trip);
                return;
            }
        }
    }
}

// Demo
const company = new RentalCompany("Best Rent");

const car1 = new Car("Toyota", "Supra");
const car2 = new Car("BMW", "M3");

company.addCar(car1);
company.addCar(car2);

const trip1 = new Trip("Ben", "26.06.2025", 54000);
const trip2 = new Trip("Mbappe", "13.12.2024", 76000);

company.addTripToCar("Supra", trip1);
company.addTripToCar("M3", trip2);

console.log(company.getCarWithMostKilometers());
company.printAvailableCars();
