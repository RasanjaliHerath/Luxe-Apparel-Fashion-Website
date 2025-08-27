<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Database connection
include "db.php";

$method = $_SERVER['REQUEST_METHOD'];

// GET all accessories
if ($method === "GET") {
    $result = $conn->query("SELECT * FROM accessories ORDER BY id DESC");
    $items = [];
    while($row = $result->fetch_assoc()){
        $items[] = $row;
    }
    echo json_encode($items);
    exit();
}

// POST new accessory
if ($method === "POST") {
    $data = json_decode(file_get_contents("php://input"), true);
    $name = $conn->real_escape_string($data['name']);
    $brand = $conn->real_escape_string($data['brand']);
    $price = $conn->real_escape_string($data['price']);
    $stock = $conn->real_escape_string($data['stock']);
    $category = $conn->real_escape_string($data['category']);
    $image = $conn->real_escape_string($data['image']); // base64 string

    $sql = "INSERT INTO accessories (name, brand, price, stock, category, image) 
            VALUES ('$name', '$brand', '$price', '$stock', '$category', '$image')";
    if($conn->query($sql)){
        echo json_encode(["success"=>true]);
    } else {
        echo json_encode(["success"=>false,"error"=>$conn->error]);
    }
    exit();
}

// PUT update accessory
if ($method === "PUT") {
    $data = json_decode(file_get_contents("php://input"), true);
    $id = $conn->real_escape_string($data['id']);
    $name = $conn->real_escape_string($data['name']);
    $brand = $conn->real_escape_string($data['brand']);
    $price = $conn->real_escape_string($data['price']);
    $stock = $conn->real_escape_string($data['stock']);
    $category = $conn->real_escape_string($data['category']);
    $image = $conn->real_escape_string($data['image']);

    $sql = "UPDATE accessories SET name='$name', brand='$brand', price='$price', stock='$stock', category='$category', image='$image' WHERE id=$id";
    if($conn->query($sql)){
        echo json_encode(["success"=>true]);
    } else {
        echo json_encode(["success"=>false,"error"=>$conn->error]);
    }
    exit();
}

// DELETE accessory
if ($method === "DELETE") {
    $id = $_GET['id'];
    $sql = "DELETE FROM accessories WHERE id=$id";
    if($conn->query($sql)){
        echo json_encode(["success"=>true]);
    } else {
        echo json_encode(["success"=>false,"error"=>$conn->error]);
    }
    exit();
}
?>
