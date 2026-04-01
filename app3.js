// objects oriented programming in js
class superHero { 
    superheroName = 'dhg' 
    location = 'earth' 

    constructor(location) {
         //console.log('inside constructor') 
         if(location) {
            this.location = location
         }
    }

    getName() {
        return this.superheroName
    }  
  
    getLocation() {
        return this.location
    }

}  

// console.log(superHero.superheroName)  // undefined

 const hero = new superHero('jupiter')  
 const hero2 = new superHero()

//console.log(hero.getLocation())
//console.log(hero2.getLocation())  

//-----------------------Inheritance------------------------

class SuperHero {
    name= 'Noden Red'
    power = 'Fly'   


    constructor (villainName) { 
        this.villainName = villainName

    }

    fightWithVillain() {
       console.log("fight with", this.villainName)
    }

}  

class SilverSurfer extends SuperHero {
    constructor () {
        super("Galactus")
    }  

    // by the use of super keyword we can init value in parent class also  

    getDetails() {
        console.log(this.name)
        console.log(this.power)
        
    }    

    fightWithVillain() {
        super.fightWithVillain()
    }
    
} 

const Hero  = new SilverSurfer()  

//console.log(Hero.name) 
//console.log(Hero.getDetails())
console.log(Hero.fightWithVillain())  


// -----------------encapsulation  --------------------------------

class army {
    name = 'abc'
}


// wrapping of data units  
const  obj = {
    hghs: 'hgsd',
    vbs: 1

}  

// -------------------------abstraction---------------------------------

class developerWork {
    finishWork() {
        throw new Error('Implement finish')
    } 

    shareUpdate() {}
}  

class Developer extends developerWork {} 

const dev = new Developer()  

dev.finishWork() 

//------------------------Polymorphism----------------------------  

class pilot {
    fly(place) {  
        console.log('flying') 

        if (place) {
            console.log('flying above India')
        }
        
    }
}  

const eng = new pilot() 
//console.log(eng.fly())  

console.log(eng.fly('india'))   

//------------private method ------------------  

class superHero1{  

    #superPower = 'boat'
}  

const SilverSurfer1 = new superHero1() 

console.log(SilverSurfer1.superPower)






