package SM.example.studentmanagement.repository;

import SM.example.studentmanagement.entity.Admin;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AdminRepository extends JpaRepository<Admin ,Long> {

}
