package SM.example.studentmanagement.controller;

import SM.example.studentmanagement.entity.Student;
import SM.example.studentmanagement.entity.Teacher;
import SM.example.studentmanagement.enums.Section;
import SM.example.studentmanagement.service.StudentService;
import SM.example.studentmanagement.service.TeacherService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/teacher")
public class TeacherController {

    public final TeacherService teacherService;
    public final StudentService studentService;
    public TeacherController(TeacherService teacherService,StudentService studentService){
        this.teacherService=teacherService;
        this.studentService=studentService;
    }

    @GetMapping("/findById/{employeeId}")
    public Teacher findByEmployeeId(@PathVariable String employeeId){
        return teacherService.findByEmployeeId(employeeId);
    }

    @GetMapping("/Attendance/{employeeId}/{section}")
    public List<Student> toMarkAttendance(@PathVariable String employeeId,@PathVariable Section section){
        return teacherService.findByDepartmentAndSection(employeeId,section);
    }

    @PutMapping("/update-student/{studentRegNo}")
    public Student updateMyStudent(@RequestParam String mentorId, @PathVariable String studentRegNo, @RequestBody Student studentData) {
        return teacherService.updateStudentByMentor(mentorId, studentRegNo, studentData);
    }

    @GetMapping("/findStudent/{registerNumber}")
    public Student findStudent(@PathVariable String registerNumber){
        return studentService.getByRegisterNumber(registerNumber);
    }

    @GetMapping("/{teacherId}/students")
    public List<Student> getMyStudents(@PathVariable Long teacherId) {
        return studentService.findByMentorId(teacherId);
    }

}
