<?php
$host = "localhost";
$user = "root";  // default XAMPP user
$pass = "";      // leave empty (no password by default)
$dbname = "fa_web";

$conn = new mysqli($host, $user, $pass, $dbname);

if ($conn->connect_error) {
    die(json_encode(["success" => false, "message" => "DB Connection failed"]));
}
?>
