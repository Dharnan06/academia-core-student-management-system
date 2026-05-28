package SM.example.studentmanagement.controller;

import SM.example.studentmanagement.entity.Student;
import SM.example.studentmanagement.service.StudentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/students")
@CrossOrigin(origins = "http://localhost:5173") // Allow your React app to talk to this controller
public class StudentController {

    private final StudentService studentService;

    public StudentController(StudentService studentService){
        this.studentService = studentService;
    }

    // This is for admin or specific lookups
    @GetMapping("/register/{registerNumber}")
    public Student getByRegisterNumber(@PathVariable String registerNumber){
        return studentService.getByRegisterNumber(registerNumber);
    }

    // This is for the Student Dashboard to fetch its own profile
    @GetMapping("/profile/{email}")
    public Student getStudentProfile(@PathVariable String email) {
        return studentService.findByEmail(email);
    }
}
