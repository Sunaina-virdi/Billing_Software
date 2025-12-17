package com.springboot.billingSoftware.service;

import com.springboot.billingSoftware.io.CategoryRequest;
import com.springboot.billingSoftware.io.CategoryResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface CategoryService {

//  add category
    CategoryResponse add(CategoryRequest request, MultipartFile file);

//    get category
    List<CategoryResponse> read();

//    delete category
    void delete(String categoryId);


}
