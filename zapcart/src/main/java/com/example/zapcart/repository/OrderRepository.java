package com.example.zapcart.repository;

import com.example.zapcart.model.OrderList;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRepository extends JpaRepository<OrderList, Long> {
}
