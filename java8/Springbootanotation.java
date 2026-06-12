//Springboot anotations
//get,post,put,delete

//localhost:8080/users

@RestController
@RequestMapping("/users");

//is users ke bd agar get request aygi to /get p handle hogi

public class UserController{

    @RequestMapping("/get")
    public String getUsers(){
        System.out.println("getting user");
        return "all users";
    }
    @PostMapping("/post")
    public String postUsers(){
        System.out.println("getting user");
        return "all users";
    }

    @GetMapping("/get")
     public String getUsers(){
        System.out.println("getting user");
        return "all users";
    }
      @PutMapping("/put")
     public String getUsers(){
        System.out.println("getting user");
        return "all users";
    }
}

//@Service anotaion is for service class logic k liy koi class bni to service class

@Service
public class Us{

}

//agar koi dOa logic hai database logic 
@Repository
public class UserRepository{
    //data logic
    //database operations
}

//@EnableAutoConfiguurations
//pom.xml me jo bhi dependecy availble hai
//based on  that dependency use related Autoconfigration enable hojata hai

//
//app.port = 6000
//app.name = "dddd"
//esa kuch read krne k liy apni file me

//@PropertySource
//@value

@Component
public class MyConfigValues{
    @Value("${app.name}")
    private String app.Name;
    @Value("${app.port}")
}