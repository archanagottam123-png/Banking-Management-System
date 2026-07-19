USE banking_management;

INSERT INTO users (username, email, password, full_name, phone, enabled)
VALUES ('admin', 'admin@bank.com', '$2a$10$6v1k4k7pxo4dHRnA2v3k2uQx1LQ4a8q3yCwXOW5mV1L2W5uM2q3C2', 'System Administrator', '9999999999', TRUE);

INSERT INTO user_roles (user_id, role_id)
VALUES (1, 2);
