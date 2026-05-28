package SM.example.studentmanagement.controller;

import SM.example.studentmanagement.entity.Student;
import SM.example.studentmanagement.entity.Teacher;
import SM.example.studentmanagement.service.AdminService;
import SM.example.studentmanagement.service.StudentService;
import SM.example.studentmanagement.service.TeacherService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

@RestController
@RequestMapping("/admin")
public class AdminController {

    private final AdminService adminService;
    private final StudentService studentService;
    private final TeacherService teacherService;
    public AdminController(AdminService adminService,TeacherService teacherService,StudentService studentService){
        this.teacherService=teacherService;
        this.studentService=studentService;
        this.adminService=adminService;
    }

    @PostMapping(value = "/addStudent", consumes = {"multipart/form-data"})
    public ResponseEntity<?> addStudent(
            @RequestPart("student") Student student,
            @RequestPart("image") MultipartFile imageFile) {
        try {
            return ResponseEntity.ok(adminService.addNewStudent(student, imageFile));
        } catch (IOException e) {
            return ResponseEntity.status(500).body("Student upload failed: " + e.getMessage());
        }
    }

    @PostMapping(value = "/addTeacher", consumes = {"multipart/form-data"})
    public ResponseEntity<?> addTeacher(
            @RequestPart("teacher") Teacher teacher,
            @RequestPart("image") MultipartFile imageFile) {
        try {
            return ResponseEntity.ok(adminService.addNewTeacher(teacher, imageFile));
        } catch (IOException e) {
            return ResponseEntity.status(500).body("Teacher upload failed: " + e.getMessage());
        }
    }

    @GetMapping("/findStudent/{registerNumber}")
    public Student findStudent(@PathVariable String registerNumber){
        return studentService.getByRegisterNumber(registerNumber);
    }

    @GetMapping("/findTeacher/{employeeId}")
    public Teacher findTeacher(@PathVariable String employeeId){
        return teacherService.findByEmployeeId(employeeId);
    }

    @PutMapping("/assignMentor/student/{registerNumber}/teacher/{employeeId}")
    public Student assignMentor(@PathVariable String registerNumber,@PathVariable String employeeId){
        return adminService.assignMentor(registerNumber,employeeId);
    }

    @PutMapping("/updateStudent/{registerNumber}")
    public Student updateStudent(@PathVariable String registerNumber, @RequestBody Student studentDetails) {
        return adminService.updateStudent(registerNumber,studentDetails);
    }

    @DeleteMapping("/deleteStudent/{registerNumber}")
    public ResponseEntity<String> deleteStudent(@PathVariable String registerNumber) {
        adminService.deleteStudent(registerNumber);
        return ResponseEntity.ok("Student deleted successfully.");
    }

    @DeleteMapping("/deleteTeacher/{employeeId}")
    public ResponseEntity<String> deleteTeacher(@PathVariable String employeeId) {
        adminService.deleteTeacher(employeeId);
        return ResponseEntity.ok("Teacher deleted successfully.");
    }

}
