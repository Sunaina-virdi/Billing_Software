package com.springboot.billingSoftware.service;

import com.springboot.billingSoftware.io.UserRequest;
import com.springboot.billingSoftware.io.UserResponse;

import java.util.List;

public interface UserService {
//    create user
    UserResponse createUser(UserRequest request);

    String getUserRole(String email);

//    user list
    List<UserResponse> readUsers();

//    delete user
    void deleteUser(String id);
}
