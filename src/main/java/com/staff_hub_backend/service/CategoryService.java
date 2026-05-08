package com.staff_hub_backend.service;

import com.staff_hub_backend.entity.Category;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public interface CategoryService {

    public List<Category> getAllCategories();

    public Category saveCategory(Category category);
}
