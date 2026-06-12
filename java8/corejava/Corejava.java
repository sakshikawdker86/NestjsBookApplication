//Main.java
public class Main{
    public static void main(String[] args)
    {
        System.out.println("Hello world");
        String s = "sakshi";
        System.out.println(s);
        final int m = 10;
        m =23;
        //will generate error final ko value assign nhi krskte
    }
}

//public static void main is a method
//data type String,int,float,char,boolean
//variables
String name = "sakshi";
int Age = 23;
float fee= 65.9f;
char studentGrade = 'B';
boolean myBool = true;

//non primitive data types
//data type which is predifined start with lowercase
//non privitive are user defined start with capital uppercase 
//it is used to call methods to perform operation

String[] cars = {"v","g"};
cars[0] = "o";
System.out.print(cars[0]);

public class Main{
    static void myMethod(){

    }
    public static void main(String[] args)
    {
        myMethod();
    }
}
//myMethod() is method of main class 
//void means it does not have return value
//method k object bnate hai 

public class Main{
    static void myMethod(String f){

        System.out.println(f + "hello")
    }

    public static void main(String[] args)
    {
        myMethod("f");
    }
}

public class Main{
    static int myMethod(int c){
      return 5 + c;
    }

    public static void main(String[] args)
    {
           System.out.println(myMethod(3));
    }
}

//oops
//fruit class hai uske object banana,apple kuch bhi
//ek class ka object bnake usko dusri class me bhi use krakte hai

public class Main{
    int x =3;
}
public class Second{
    Main myobj = new Main();
     System.out.println(myObj.x);
}

public class Main{
    int x =10;

    public static void main(String[] args)
    {
         Main  myObj = new Main();
         myObj.x = 23;
         System.out.println(myObj.x);
    }
}

public class Main{
    static void my(){
        System.out.print("static made can be called witout object");
    }
    public static void myM(){
          System.out.print("it cannot call without object");
    }
    my();
    Main myObj = new Main();
    myObj.myM(); // call the public method on the object
}

//constructor
//constructor is called to set the initial value of object

public class Main{
    String name;
    int modelYear;

    public Main(String name,int modelYear)
    {
         mname = name;
         model = modelYear;
    }

    public static void main(String[] args)
    {
        Main myObj = new Main("Mustang",1968);
        System.out.println(myObj.modelYear + " " + myObj.modelName);
    }



}
//Outputs 1969 Mustang
//public the code is accrssible for all classes
//private the code is only accessible within the declared class
//protected the code is accessible in the same package and subclass superclass

//public modifire
public class Main{
    public String fname ="john";
}
//Second.java
public class Second{
    public static void main(String[] args)
    {
        Main myobj = new Main();
        System.out.println(+ myobj.fname)
    }
}
//this is public access modifire
//private modifirer

public class Main{
    private String fname ="sakshi";

    public static void Main(){
        //new dynamic memory allocate hoti hai us object ko 
        //jisse uski sare chije use krskte hai
        Main myobj = new Main();
        System.out.println(+ myobj.fname)
    }
}



//Non-Access Modifiers

//OOPs object oreinted programing

//non paremetraized constructor
Public Student(){

}

Public Student(int a){
    //paramatrized constructor
}

//constructor overloading
Student.java
package oops;

class Student{
    int studentId;
    String studentName;
    String studentCity;

    //constructor
    public Student(){
        System.out.println("creating object:")
    }
    //constructor overloading
   public Student(int studentCity){
        //agar obj bnate time parametre dale to y wala chlega
        //Number of argu.different
        //type of argument diff
        //order of argumetns may differ
   }
  //method
  public void study(){
    System.out.println(studentName + "is studying");
  }

  //method overloading 
  //ek class me ek hi name ki bhut sare method

  public void study(float f){
        
  }

   public Double study(){

   }
}

//this keyword 
//Refer current invoking object.
//this() -> for calling current class constructor from inside 
//diffrent constructor of same class.

Class Test{
    public void show(){
        This.a
    }
    Test t = new Test();
    t.show();
    //jo bhi object bnega 
}

//inheritsnce

//it is the mechanism in java by which one class is 
//allowed to inherit the features of another class
//jisme method property sb leskti hai 
//inherit extend se hota hai 
//papa ki property bacche me ana

//child class
//child class ko sub class and derived class bhi bolte hai
Class Dog extends Animal{
  
}

//Types of Inheritance
//Single Inheritance
//jese ek parent ek child

//Multilevel Inheritence
//jese dadaji ki papa ke pas papa ki bacche k pas or bacche k pas dada ki bhi hogi

//Hirarical Inheritence
//papa ek bacche bhut sare 

//multiple inheritence
//ek baccha bhut sare bap ye class se support nhi hoga but interface se hojata hai

//Hybrid Inheritance
//sb ek dusre ko inherit krte hai

//cyclic inheritence
//a class ko hum a se hi extend kre hai or a class n B ko kiya b ne a ko

package oops;
public class Dog extends Animal{

    public Dog(){
        super();
        //parent constructor calling
    }
   
    int x =5;

    public void speak(){
        System.out.println(this.x);
        //agar parent class k variable ko use krna hai to super k use hoga
        System.out.println(super.x);
    }
}

//Overriding
//Method Overriding

//ek class hai Mohan Lal father hai isme jo bhi method hai
//usko child inherit kra hai uske method bhi 
//uske bacche k pas agyi hai 
//but shyam satisfied nhi hai
//vo method k body wagera bdlna cha rha hai 
//to shyam krskta hai ise override krna bolte hai
//ap apke bap k diye hyi chije ko chnge kre ho redifine kre ho

//parent
Parent.java

pacakge oops;

public class Parent{
    public void m1(){
        System.out.println("i am m1() of parent")
    }
}
//child class
 class Child extends Parent{
    //bacche ne overide krdiya papa k method ko
        public void m1(){
            System.out.println("i am m1 of child")
        }
}

//Main.java
public class Main{
    public static void main(String[] args)
    {
        Child child1 = new Child();
        child1.m1();
    }
}


//public//protected//default//private

//Encapsulation
//class ke variable and methods in a single unit
//hum private bna dete hai taki bhr se koi access
//nhi kr ske secuirity bdne k liy getter setter use krske hai

//Abstraction  Showing features and hiding internal details
//Abstract CLass
//Interface

//exmple cpu bnd chalu hora h but internal details hide
//hori hai apko ander k kam n pta 

//100% abstraction => Interfaces se achive hoti hai
//0% to 100% abstraction=> Abstract Classes

//Abstract method 

Public void calculator(){

}

//jiske pas body nhi hai vo abstract method hai adhuri method
abstract public void call();
//iska rule hai ki abstract class k object nhi create 
//krskte iske child class hi implementation provide krti hai

//
MyClass.java
//50% abstraction
abstract public class MyClass{
    public void call(){
        System.out.println("Caluclating")
    }
    //abstract method
   abstract public void launchrocket();
   
   

}

abstract public class MyChild extends MyClass{
    public void launchrocket(){
        System.out.println("MyChild is going to launch rocker")
    }
}

class start
{
    public static void main(String[] args)
    {
        MyClass ob = new Child();
        ob.cal();
        ob.launchrocket()
    }
}

//interface

public interface Shape{
    //By default public static final hote hai 
    int i =34;

    //method normal bna rhe ho to vo automatic public abstrsct hojygi

    void calculateArea(int r);

}

class Circle implements Shape
{
     public void calculateArea(int r)
     {
        System.out.println("Area of circle" + (Math.PI * r *r) )
     }

     public static void main(String[] args)
     {
        Shape s1 = new Circle();
        s1.calculateArea(r:2);
     }
}

//Abstractclass / interface diffrence

//Polymorphism 
//Poly = Many
//Morph = Forms

//compile time polymorphism :- object bound with their functionaity at the compile time 
//achive with Overloading
//run time polymorphism :- object is bound with their functinality at the run time
//achive with Overriding

Main.java

public class Main {
    public static void main(String[] args)
    {
        System.out.println("this is just testing");
        Student student = new Student();
        student.read();
    }
}

Student.java
public class Student{
    //compile time p decide hojata hai
 //name samw hai but functionality alg hai overloading
    public void read(){
        System.out.println("Student is real")
    }

    public void read(String bookname){
        System.out.println("Reading" + bookname)
    }
}

//run time overiding /polymorphism
public class Main{
    public static void main(String[] args)
    {
        //object ko chnge krke functionality ko
        //chnge krdiya
        Person person = new Emp();
        person.showDetail();
    }
}



Person.java

public class Person{
    public void showDetail(){
        System.out.println("Basic details of person")
    }
}

//

Emp.java

public class Emp extends Person{
    public void showDetail(){
        System.out.println("showing the detail of person")
    }
}

//Packages
//packages kese create krna hai
//packages help krte hai ek file me same name ki
//2 class banana
//ap apne project me controlers,databse sb file alg 
//alg krke rkh skhe
//suppose ek folder me manali ki pjoyto
//dusre me goa ki etc

//1 Create a folder of your pacakges name mypack
//2 Declare the pacakge  file k name bhi same hoga
//Start.java

//what is exception
//what is exception handling
//why to handle exception
//how to handle exception in java
//try with catch practical example
//Creating and using our own Exception

//Source code => compiler => Interpreter

//ex jese r1 ek raja hai usko raja r2 pr var krna ho
//pr r2 raja ko uski planning pta chl gyi to compile time 

//jb usi time ldai ke time  pta chlra ho to vo run time hoga
//ek program start hua 1-10 tk chlna tha but 5 p atack gya error k wjh se to program abnormal condition me terminate hojyga
//to usko handle krke vo chorke jha error h age exexute krke normal condition me terminate hona

//try / catch / finally / throw

//jis code me possiblity hoti hai error ki usko try block me rkho
//or error ayi to vo cathc me handle hogi 
//try{}catch(Exception e){}and finally blocvk finnaly always executed

//how to create custom exception

class AgeInvalidException extends Exception
{
         AgeInvalidException()
         {
            super("Age is invalid")
         }
         AgeInvalidException(String message)
         {
            super(messege);
         }
}

AgeInvalidException ex = new AgeInvalidException()
class Tommy extends Human
{

}


//collection Framework

//Collection ??? 
//Any group of individual objects which are represented as
//a single unit is known as the collection of objects

//Framework?
//A framework is a set of classes and interfaces which 
//provide a ready made architecture
//is java API which provides architecture to store 
//and manipulate group of objects

//Collection Map Set List Queue Etc..

//Collection ke child => List and set

//list indexed collection [0,1,2...] order is preserved duplicates are allowed

//set not indexed collection order is not preserved duplicates are not allowed

//List ke child => ArrayList , LinkedList , Vector

//ArrayList working on dynamic array

//LinkedList DoubleLinkedList

//Vector dynamic array

//Set child => HashSet and SortedSet
//HashSet child => LinkedHashSet

//SortedSet child => TreeSet asc num , String custom 

//Itrator se traverse krskte hai forward dirrection me

//ListIterator <= backward direction me traverse 

//Map child Hashmap SortedMap
//HashMap child LinkedHashMap
//SortedMap child TreeMap - keywsie Sorting

//Coding Collection

public class Main{
    public static void main(String[] args)
    {
           ArrayList<String> names = new ArrayList<String>();
           names.add("Durgesh");
           names.add("Sitara");

           System.out.println(names);
           System.out.println(names.get(0));

           //un type safe
           LinkedList list = new LinkedList();
           list.add("sachin");
           list.add(101);
           System.out.println(list);

           System.out.println(names.contains("sakshi"));
           
           //check for empty
           System.out.println(names.isEmpty());

           //setting value..
           names.set(1,"Ram");
           //
           names.add(index:1,element:"ram");
           System.out.println(names);

           //remove all elements
           names.clear();

           Vector<Stirng> vector = new Vector<>();
           vector.addAll(names);

           System.out.println("VECTOR" +vector);

           //hashset 

           HashSet<Double>nms = new HashSet<>();
           nms.add(34.12354);
           nms.add(14.14);
           nms.add(99.3);
           nms.add(5);
           System.out.println(nms);
           System.out.println();

           TreeSet<Double> tset = new TreeSet<>();
           tset.addAll(nms);
           System.out.println(tset)
    }
}


//TraverseExample.java

public static void main(String[] args)
{
    ArrayList<String> names = new ArrayList<String>();
    names.add("Durgesh");
    names.add("Sitara");

    //for each loop:
    for(String str:names)
    {
        System.out.println(str + "\t" +str.length())
    }
    //traversing using Iterator
    Iterator<String> itr = names.iterator();
    while(itr.hasNext())
    {
        String next = itr.next();
        System.out.println(next);
    }
    //backward traversal of collection 
    ListIterator<String> litr = names.ListIterator(names.size());
    while(litr.hasPrevious())
    {
        String previous = litr.previous();
        System.out.println(previous);
    }
}



//polymorphism ek chij alg alg behave krskti hai
//object to behave diffrently
//compile time static binding
//Overloading 
//jese M1(int 1) and M1(double d) compile time pe pta chlega konsa run hoga

//Overriding
//Parent m1() and Child M1() body dono me hai but run krte time jiska object bna vo call hogyi

pacakge poly;
//compile time polymorphism 
public class Main{
    public static void main(String[] args)
    {
        System.out.println("Testing");
        Student student = new Student();
        student.read();
        student.read(bookname:"this rjfjf")
    }
}

public class Student{
    public void read(){
        System.out.println("Reading xyx")
    }
    public void read(String bookname)
    {
        System.out.println("Reading" + bookname)
    }
}

//run time polymorphism
pacakge poly;

Main.java

public class Main{
    public static void main(String[] args)
    {
        Person person = new Emp();
        person.showDetail();
    }
}

public class Person{
    public void showDetail(){
        System.out.println("Basic details of person")
    }
}

Emp.java

package poly;

public class Emp extends Person{
    public void showDetail(){
        System.out.println("Showing detail")
    }
}

Here’s an explanation of the concepts you’ve mentioned:

### 1. **Polymorphism**  
Polymorphism allows a single interface to represent different types or behaviors. It comes in two main types:  
- **Compile-Time Polymorphism (Static Polymorphism):** Achieved through **method overloading**. Multiple methods have the same name but differ in parameters.  
  Example:  
  ```java
  class MathOperations {
      int add(int a, int b) {
          return a + b;
      }
      double add(double a, double b) {
          return a + b;
      }
  }
  ```
- **Run-Time Polymorphism (Dynamic Polymorphism):** Achieved through **method overriding**. The method to be executed is determined at runtime based on the object type.  
  Example:  
  ```java
  class Animal {
      void sound() {
          System.out.println("Animal makes a sound");
      }
  }
  class Dog extends Animal {
      @Override
      void sound() {
          System.out.println("Dog barks");
      }
  }
  ```

### 2. **Static Method**  
- Belongs to the class, not any specific instance.  
- Called using the class name rather than an object.  
- Cannot be overridden (hidden instead if a subclass defines a method with the same signature).  
  Example:  
  ```java
  class Example {
      static void display() {
          System.out.println("Static method in Example class");
      }
  }
  ```

### 3. **Private Method**  
- Accessible only within the same class.  
- Not visible to subclasses or outside classes.  
- Cannot be overridden.  
  Example:  
  ```java
  class Example {
      private void secretMethod() {
     00     System.out.println("This is private");
      }
  }
  ```

### 4. **Protected Method**  
- Accessible within the same package and by subclasses (even in a different package).  
  Example:  
  ```java
  class Parent {
      protected void show() {
          System.out.println("Protected method");
      }
  }
  class Child extends Parent {
      void access() {
          show(); // Accessible in subclass
      }
  }
  ```

### 5. **Override**  
- Redefining a method in a subclass that is already defined in its parent class.  
- The method in the subclass should have the same signature and return type.  
- Must use the `@Override` annotation for clarity.  
  Example:  
  ```java
  class Parent {
      void greet() {
          System.out.println("Hello from Parent");
      }
  }
  class Child extends Parent {
      @Override
      void greet() {
          System.out.println("Hello from Child");
      }
  }
  ```

Let me know if you'd like further examples or clarification!







