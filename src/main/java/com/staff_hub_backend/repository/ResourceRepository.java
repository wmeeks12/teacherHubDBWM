package com.staff_hub_backend.repository;

import com.staff_hub_backend.entity.Resource;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;


@Repository
public interface ResourceRepository extends JpaRepository<Resource, Long> {

    List<Resource> findByTitleContainingIgnoreCase(String keyword);

    List<Resource> findByCategoryId(Long categoryId);
}
