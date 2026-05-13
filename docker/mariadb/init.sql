-- =====================================================
-- MiniFood MariaDB Initialization
-- Creates 4 databases for each service
-- =====================================================

CREATE DATABASE IF NOT EXISTS userdb    CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS fooddb    CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS orderdb   CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS paymentdb CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Grant all privileges to the service user on each database
GRANT ALL PRIVILEGES ON userdb.*    TO 'minifood'@'%';
GRANT ALL PRIVILEGES ON fooddb.*    TO 'minifood'@'%';
GRANT ALL PRIVILEGES ON orderdb.*   TO 'minifood'@'%';
GRANT ALL PRIVILEGES ON paymentdb.* TO 'minifood'@'%';

FLUSH PRIVILEGES;
