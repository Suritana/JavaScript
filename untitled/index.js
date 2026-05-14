let user = {
    name: 'John',
    surname: 'Smith',

}
user.name = 'Pete'
user.name = delete user.name

let myBrowser = {
    name: 'Microsoft Internet Explorer',
    version: 9.0
}

for (let key in myBrowser) {
    console.log(myBrowser[key])
}

function isEmpty(obj) {
    return Object.keys(myBrowser).length === 0;
}
console.log(isEmpty({}));

const user2 = {
    name: "John"
};

//const не делает объект неизменяемым он запрещает только переназначение переменной.
// это будет работать? да
//user2.name = "Pete";
// а это? нет
//user2 = 123;

function multiplyNumeric(obj){
    for (let key in obj){
        if (typeof obj[key] === 'number') {
            obj[key] *= 2;
        }
    }
}
let testNum = {
    num1: 123,
    num2: 5,
    notNum: 'isNotNumber'
}
multiplyNumeric(testNum);
console.log(testNum);

let calculator= {
    read(a,b){
        this.a = a;
        this.b = b;
    },
    sum(){
        return this.a + this.b;
    },
    mul() {
        return this.a * this.b;
    }

}
calculator.read(2,4);
console.log(calculator.sum());
console.log(calculator.mul());

let ladder = {
    step: 0,
    up() {
        this.step++;
        return this;
    },
    down() {
        this.step--;
        return this;
    },
    showStep: function() { // показывает текущую ступеньку
        console.log(this.step);
        return this;
    }
};

ladder.up();
ladder.up();
ladder.down();
ladder.showStep(); // 1
ladder.down();
ladder.showStep(); // 0

ladder
    .up()
    .up()
    .down()
    .showStep()
    .down()
    .showStep();

function Browser(name, version){
    this.name = name;
    this.version = version;
    this.aboutBrowser =function (){
        console.log(this.name,this.version);
    }
}
const MyBrowser = new Browser("Microsoft Internet Explorer", 9.0)
MyBrowser.aboutBrowser()

function employee(name,department,phone,salary){
    this.name = name;
    this.department = department;
    this.phone = phone;
    this.salary = salary;
    this.aboutEmployee = function(){
        console.log(this.name,this.department,this.phone,this.salary);
    }
}
const Vas = new employee("Vas","marketing","+923 617 XXXX", 12000)
Vas.aboutEmployee();

function Calculator(){
    this.read=function(a,b){
        this.a = a;
        this.b = b;
    }
    this.sum=function(){
        return this.a + this.b
    }
    this.mul=function(){
        return this.a * this.b
    }

}
const calculator2 = new Calculator()
calculator2.read(5, 5);
console.log(calculator2.sum());
console.log(calculator2.mul());

function Accumulator(startingValue){
    this.value = startingValue;
    this.read=function(a){
        this.value+=a;
    }

}
let accumulator = new Accumulator(1);
accumulator.read(10);
accumulator.read(5);
console.log(accumulator.value);

let animal = {
    jumps: null
};
let rabbit = {
    __proto__: animal,
    jumps: true
};
console.log(rabbit.jumps); // ? (1)
delete rabbit.jumps;
console.log(rabbit.jumps); // ? (2)
delete animal.jumps;
console.log(rabbit.jumps); // ? (3)

let animal1 = {
    eat() {
        this.full = true;
    }
};
let rabbit1 = {
    __proto__: animal1
};
rabbit1.eat();
console.log('rabbit.full:', rabbit1.full);
console.log('animal.full:', animal1.full);

let hamster = {
    eat(food) {
        this.stomach.push(food);
    }
};

let speedy = {
    __proto__: hamster,
    stomach: []
};

let lazy = {
    __proto__: hamster,
    stomach: []
};

speedy.eat("apple");
console.log(speedy.stomach);
console.log(lazy.stomach);
//у них был общий масси, сейчас разные

// Добавление свойства по умолчанию к встроенному объекту
String.prototype.color = "black";
// Добавление (изменение) метода к встроенному объекту
String.prototype.write = stringWrite;
String.prototype.size = 5;
function stringWrite(){
    console.log("Цвет текста: " + this.color);
    console.log("Текст: " + this.toString())
    console.log("размер "+ this.size)
}
// используем измененный класс
let s = new String("Это строка");
s.color = "red";
s.size = 6;
s.write();
let s2 = new String("Вторая строка");
s.size = 7;
s2.write();

function Rabbit11() {}
Rabbit11.prototype = {
    eats: true
};
let rabbit11 = new Rabbit11();
console.log(rabbit11.eats); // true

//Rabbit.prototype = {}; тру так как rabbit по старой сыллке обращается
//Rabbit.prototype.eats = false; фалз так как меняем значение
//delete rabbit.eats; удаляем то чего нет
//delete Rabbit.prototype.eats; андефаинд так как удалили eats

class Clock1 {
    constructor(hours, minutes, seconds) {
        this.hours = hours;
        this.minutes = minutes;
        this.seconds = seconds;
    }
    SeeTime (){
        console.log(`Часы ${this.hours},минуты ${this.minutes},секунды ${this.seconds}`);
    }
}

clock1 = new Clock1(10, 15 ,23);
clock1.SeeTime();

class Animal {
    constructor(name) {
        this.name = name;
    }
}

class Rabbit extends Animal {
    constructor(name) {
        super(name);           // при наследовании к родителю нужно относится черз super
        this.created = Date.now();
    }
}

let rabbit12 = new Rabbit("Белый кролик");
console.log(rabbit12.name);    // "Белый кролик"
console.log(rabbit12.created); // текущее время

class Clock {
    constructor(template) {
        this.template = template;
    }
    render() {
        let date = new Date();
        let hours = date.getHours();
        if (hours < 10) hours = '0' + hours;
        let mins = date.getMinutes();
        if (mins < 10) mins = '0' + mins;
        let secs = date.getSeconds();
        if (secs < 10) secs = '0' + secs;
        let output = this.template
            .replace('h', hours)
            .replace('m', mins)
            .replace('s', secs);
        console.log(output);
    }
    stop() {
        clearInterval(this.timer);
    }
    start() {
        this.render();
        this.timer = setInterval(() => this.render(), 1000);
    }
}
let clock = new Clock("h m s");
clock.start();

class ExtendedClock extends Clock {
    constructor(template, precision = 1000) {
        super(template); // вызываем конструктор родителя
        this.precision = precision; // добавляем новое свойство
    }

    // Переопределяем метод start
    start() {
        this.render();
        this.timer = setInterval(() => this.render(), this.precision);
    }
}

// Проверка
let clock123 = new ExtendedClock("h:m:s", 2000); // будет тикать каждые 2 секунды
clock123.start();

// Можно создать с precision по умолчанию (1000 мс)
let defaultClock = new ExtendedClock("h:m:s");
defaultClock.start();

class Stock {
    constructor() {
        this.boxes = [];
        this.nextId = 0;
    }

    // Добавить коробку на склад
    add(w, v) {
        const box = {
            id: this.nextId++,
            w: w,
            v: v,
            timestamp: Date.now() // для определения "старости" коробки
        };
        this.boxes.push(box);
        return box.id;
    }

    // Вернуть номер коробки грузоподъемности хотя бы min_w
    getByW(min_w) {
        let suitableBoxes = this.boxes.filter(box => box.w >= min_w);

        if (suitableBoxes.length === 0)
            return -1;

        // Сортируем по грузоподъемности (возрастание), затем по времени прибытия
        suitableBoxes.sort((a, b) => {
            if (a.w !== b.w)
                return a.w - b.w;
            return a.timestamp - b.timestamp;
        });

        const selectedBox = suitableBoxes[0];
        const index = this.boxes.findIndex(box => box.id === selectedBox.id);
        this.boxes.splice(index, 1);

        return selectedBox.id;
    }

    // Вернуть номер коробки объема хотя бы min_v
    getByV(min_v) {
        let suitableBoxes = this.boxes.filter(box => box.v >= min_v);

        if (suitableBoxes.length === 0) return -1;

        // Сортируем по объему (возрастание), затем по времени прибытия
        suitableBoxes.sort((a, b) => {
            if (a.v !== b.v) return a.v - b.v;
            return a.timestamp - b.timestamp;
        });

        const selectedBox = suitableBoxes[0];
        const index = this.boxes.findIndex(box => box.id === selectedBox.id);
        this.boxes.splice(index, 1);

        return selectedBox.id;
    }

    // Показать все коробки на складе (для отладки)
    showAll() {
        console.log("Коробки на складе:");
        this.boxes.forEach(box => {
            console.log(`ID: ${box.id}, w: ${box.w}, v: ${box.v}`);
        });
    }
}

// Тестирование класса Stock
function testStock() {
    const stock = new Stock();

    console.log("=== Тестирование склада ===\n");

    // Добавляем коробки
    console.log("Добавление коробок:");
    console.log("Добавлена коробка 1 (w=10, v=5): ID", stock.add(10, 5));
    console.log("Добавлена коробка 2 (w=20, v=3): ID", stock.add(20, 3));
    console.log("Добавлена коробка 3 (w=15, v=8): ID", stock.add(15, 8));
    console.log("Добавлена коробка 4 (w=10, v=10): ID", stock.add(10, 10));
    console.log("Добавлена коробка 5 (w=25, v=15): ID", stock.add(25, 15));

    console.log("\nНачальное состояние:");
    stock.showAll();

    console.log("\n--- Поиск по грузоподъемности ---");
    console.log("Ищем коробку с w >= 10:");
    let result = stock.getByW(10);
    console.log("Выдана коробка ID:", result);
    stock.showAll();

    console.log("\nИщем коробку с w >= 15:");
    result = stock.getByW(15);
    console.log("Выдана коробка ID:", result);
    stock.showAll();

    console.log("\nИщем коробку с w >= 100 (нет подходящих):");
    result = stock.getByW(100);
    console.log("Результат:", result);

    console.log("\n--- Поиск по объему ---");
    console.log("Добавляем еще коробок:");
    stock.add(30, 20);
    stock.add(5, 12);
    stock.showAll();

    console.log("\nИщем коробку с v >= 10:");
    result = stock.getByV(10);
    console.log("Выдана коробка ID:", result);
    stock.showAll();

    console.log("\nИщем коробку с v >= 15:");
    result = stock.getByV(15);
    console.log("Выдана коробка ID:", result);
    stock.showAll();

    console.log("\n--- Проверка приоритета (минимальная подходящая) ---");
    const stock2 = new Stock();
    stock2.add(5, 10);
    stock2.add(8, 10);
    stock2.add(5, 20);
    console.log("Добавлены коробки: w=5,v=10 | w=8,v=10 | w=5,v=20");

    console.log("Ищем коробку с w >= 5 (должна выдать первую w=5):");
    result = stock2.getByW(5);
    console.log("Выдана коробка ID:", result);
}

// Запуск тестов
testStock();