<?php
// Allow React frontend to connect
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

include "db.php"; // Make sure this contains your $conn database connection

// Get JSON input
$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    echo json_encode(["success" => false, "message" => "No input received"]);
    exit;
}

// Accept either "fullName" or "fullname"
$username = isset($data["username"]) ? trim($data["username"]) : "";
$password = isset($data["password"]) ? $data["password"] : "";
$email    = isset($data["email"]) ? trim($data["email"]) : "";
$fullName = isset($data["fullName"]) ? trim($data["fullName"]) : (isset($data["fullname"]) ? trim($data["fullname"]) : "");

// Validate input
if (!$username || !$password || !$email || !$fullName) {
    echo json_encode(["success" => false, "message" => "Please fill in all fields"]);
    exit;
}

// Hash the password
$hashedPassword = password_hash($password, PASSWORD_DEFAULT);

// Prepare SQL statement
$sql = "INSERT INTO admins (username, password, email, fullname, created_at) VALUES (?, ?, ?, ?, NOW())";
$stmt = $conn->prepare($sql);
$stmt->bind_param("ssss", $username, $hashedPassword, $email, $fullName);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Admin registered successfully"]);
} else {
    // Check for duplicate username or email
    if ($conn->errno == 1062) {
        echo json_encode(["success" => false, "message" => "Username or email already exists"]);
    } else {
        echo json_encode(["success" => false, "message" => "Database error: " . $conn->error]);
    }
}

$stmt->close();
$conn->close();
?>
