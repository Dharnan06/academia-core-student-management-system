package SM.example.studentmanagement.controller;

import SM.example.studentmanagement.dto.LoginRequest;
import SM.example.studentmanagement.entity.Admin;
import SM.example.studentmanagement.repository.StudentRepository;
import SM.example.studentmanagement.repository.TeacherRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class AuthController {

    private final StudentRepository studentRepository;
    private final TeacherRepository teacherRepository;

    public AuthController(StudentRepository studentRepository, TeacherRepository teacherRepository) {
        this.studentRepository = studentRepository;
        this.teacherRepository = teacherRepository;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest loginRequest) {
        String email = loginRequest.getUsername();
        String password = loginRequest.getPassword();

        // 1. Check Admin
        if (email.equals("dharnanm@gmail.com") && password.equals("dharnan@06")) {
            // No changes needed for Admin
            return ResponseEntity.ok(new LoginResponse("SUCCESS", "ADMIN", "Dharnan", null));
        }

        // 2. Check Teacher
        var teacher = teacherRepository.findByEmail(email);
        if (teacher.isPresent() && teacher.get().getPassword().equals(password)) {
            // CHANGE: Pass the full teacher object here
            return ResponseEntity.ok(new LoginResponse("SUCCESS", "TEACHER", teacher.get().getName(), teacher.get()));
        }

        // 3. Check Student
        var student = studentRepository.findByEmail(email);
        if (student.isPresent() && student.get().getPassword().equals(password)) {
            return ResponseEntity.ok(new LoginResponse("SUCCESS", "STUDENT", student.get().getName(), null));
        }

        return ResponseEntity.status(401).body(new LoginResponse("FAILURE", null, null, null));
    }

    // Updated Inner Class to support full object data
    class LoginResponse {
        public String status;
        public String role;
        public String name;
        public Object teacher; // Add this field to hold the extra data

        public LoginResponse(String status, String role, String name, Object teacher) {
            this.status = status;
            this.role = role;
            this.name = name;
            this.teacher = teacher;
        }
    }
}