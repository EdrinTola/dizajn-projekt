CREATE DATABASE IF NOT EXISTS fitplus CHARACTER SET utf8mb4;
USE fitplus;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(60) NOT NULL UNIQUE,
  password_hash VARCHAR(100) NOT NULL,
  role ENUM('RECEPSIONIST','TRAJNER','ANETAR') NOT NULL,
  staff_id INT,
  member_id INT,
  FOREIGN KEY (staff_id) REFERENCES staff(id),
  FOREIGN KEY (member_id) REFERENCES members(id)
);

CREATE TABLE staff (
  id INT AUTO_INCREMENT PRIMARY KEY,
  first_name VARCHAR(60) NOT NULL,
  last_name VARCHAR(60) NOT NULL,
  phone VARCHAR(30),
  monthly_salary DECIMAL(10,2),
  type ENUM('RECEPSIONIST','TRAJNER') NOT NULL,
  shift VARCHAR(30), office VARCHAR(30),
  specialization VARCHAR(100), certification VARCHAR(100), experience_years INT
);

-- M1
CREATE TABLE members (
  id INT AUTO_INCREMENT PRIMARY KEY,
  first_name VARCHAR(60) NOT NULL,
  last_name VARCHAR(60) NOT NULL,
  birth_date DATE NOT NULL,
  phone VARCHAR(30),
  email VARCHAR(120) NOT NULL UNIQUE,
  registered_on DATE NOT NULL
);
CREATE TABLE plans (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80) NOT NULL,
  duration_months INT NOT NULL CHECK (duration_months > 0),
  price DECIMAL(10,2) NOT NULL CHECK (price > 0),
  description VARCHAR(255)
);
CREATE TABLE subscriptions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  member_id INT NOT NULL,
  plan_id INT NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  status ENUM('NE_PRITJE','AKTIV','ANULUAR') NOT NULL DEFAULT 'NE_PRITJE',
  FOREIGN KEY (member_id) REFERENCES members(id),
  FOREIGN KEY (plan_id) REFERENCES plans(id),
  INDEX (member_id)
);
CREATE TABLE payments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  subscription_id INT NOT NULL,
  amount DECIMAL(10,2) NOT NULL CHECK (amount > 0),
  paid_on DATE NOT NULL,
  method ENUM('KESH','KARTELE') NOT NULL,
  staff_id INT,
  FOREIGN KEY (subscription_id) REFERENCES subscriptions(id),
  FOREIGN KEY (staff_id) REFERENCES staff(id)
);
--M2
CREATE TABLE rooms (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(60) NOT NULL UNIQUE,
  capacity INT NOT NULL CHECK (capacity > 0),
  type VARCHAR(40)
);
CREATE TABLE fitness_classes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80) NOT NULL,
  starts_at DATETIME NOT NULL,
  duration_min INT NOT NULL CHECK (duration_min > 0),
  capacity INT NOT NULL CHECK (capacity > 0),
  level VARCHAR(30),
  status ENUM('PLANIFIKUAR','ANULUAR') NOT NULL DEFAULT 'PLANIFIKUAR',
  trainer_id INT NOT NULL,
  room_id INT NOT NULL,
  FOREIGN KEY (trainer_id) REFERENCES staff(id),
  FOREIGN KEY (room_id) REFERENCES rooms(id)
);
CREATE TABLE reservations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  member_id INT NOT NULL,
  class_id INT NOT NULL,
  reserved_on DATE NOT NULL,
  status ENUM('AKTIV','ANULUAR','PREZENT','MUNGOI') NOT NULL DEFAULT 'AKTIV',
  FOREIGN KEY (member_id) REFERENCES members(id),
  FOREIGN KEY (class_id) REFERENCES fitness_classes(id)
);