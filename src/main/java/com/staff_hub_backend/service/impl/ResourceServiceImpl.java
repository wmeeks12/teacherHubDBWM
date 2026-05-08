package com.staff_hub_backend.service.impl;

import com.staff_hub_backend.entity.Resource;
import com.staff_hub_backend.repository.ResourceRepository;
import com.staff_hub_backend.service.ResourceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.servlet.resource.ResourceResolver;

import java.util.List;
import java.util.Optional;

@Service
public class ResourceServiceImpl implements ResourceService {

    @Autowired
    private ResourceRepository resourceRepository;

    @Override
    public List<Resource> getAllResources() {
        return resourceRepository.findAll();
    }

    @Override
    public Optional<Resource> getResourceById(Long id) {
        return resourceRepository.findById(id);
    }

    @Override
    public Resource updateResource(Long id, Resource updatedResource) {
        return
                resourceRepository.findById(id).map(resource -> {
                    resource.setAudience(updatedResource.getAudience());
                    resource.setTitle(updatedResource.getTitle());
                    resource.setDescription(updatedResource.getDescription());
                    resource.setUrl(updatedResource.getUrl());
                    resource.setCategory(updatedResource.getCategory());
                    return resourceRepository.save(resource);
                }).orElseThrow(() -> new RuntimeException("Resource not found"));
    }

    @Override
    public void deleteResource(Long id) {
        resourceRepository.deleteById(id);
    }

    @Override
    public List<Resource> searchResources(String keyword) {
        return resourceRepository.findByTitleContainingIgnoreCase(keyword);
    }

    @Override
    public List<Resource> getResourcesByCategory(Long categoryId) {
        return resourceRepository.findByCategoryId(categoryId);
    }

    @Override
    public Resource createResource(Resource resource) {
        return resourceRepository.save(resource);
    }
}
