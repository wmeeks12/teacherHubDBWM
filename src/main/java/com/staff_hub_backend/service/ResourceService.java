package com.staff_hub_backend.service;


import com.staff_hub_backend.entity.Category;
import com.staff_hub_backend.entity.Resource;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public interface ResourceService {

    public List<Resource> getAllResources();

    public Optional<Resource> getResourceById(Long id);

    public Resource createResource(Resource resource);

    public Resource updateResource(Long id, Resource updatedResource);

    public void deleteResource(Long id);

    public List<Resource> searchResources(String keyword);

    public List<Resource> getResourcesByCategory(Long categoryId);


}
