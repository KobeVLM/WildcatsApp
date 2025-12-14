package com.wildcats.finder;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

@SpringBootApplication
@EnableJpaAuditing
public class WildcatsFinderApplication {
    public static void main(String[] args) {
        SpringApplication.run(WildcatsFinderApplication.class, args);
    }
}
