<?php
// Increase PHP limits for large uploads
ini_set('upload_max_filesize', '50M');
ini_set('post_max_size', '50M');
ini_set('memory_limit', '256M');

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include "db.php";

$method = $_SERVER['REQUEST_METHOD'];

if ($method === "GET") {
    $result = $conn->query("SELECT * FROM footwear ORDER BY id DESC");
    $items = [];
    while($row = $result->fetch_assoc()){
        $items[] = $row;
    }
    echo json_encode($items);
    exit();
}

if ($method === "POST" || $method === "PUT") {
    $id = $name = $brand = $price = $stock = $category = $imagePath = "";

    if ($method === "PUT") {
        $id = $_POST['id'];
    }

    $name = $conn->real_escape_string($_POST['name']);
    $brand = $conn->real_escape_string($_POST['brand']);
    $price = $conn->real_escape_string($_POST['price']);
    $stock = $conn->real_escape_string($_POST['stock']);
    $category = $conn->real_escape_string($_POST['category']);

    if (isset($_FILES['image']) && $_FILES['image']['error'] === 0) {
        $ext = pathinfo($_FILES['image']['name'], PATHINFO_EXTENSION);
        $filename = uniqid() . "." . $ext;
        $uploadDir = "uploads/";
        if (!is_dir($uploadDir)) mkdir($uploadDir, 0777, true);
        move_uploaded_file($_FILES['image']['tmp_name'], $uploadDir . $filename);
        $imagePath = $uploadDir . $filename;
    } elseif ($method === "PUT") {
        // Keep old image if not updated
        $row = $conn->query("SELECT image FROM footwear WHERE id=$id")->fetch_assoc();
        $imagePath = $row['image'];
    }

    if ($method === "POST") {
        $sql = "INSERT INTO footwear (name, brand, price, stock, category, image) 
                VALUES ('$name', '$brand', '$price', '$stock', '$category', '$imagePath')";
    } else {
        $sql = "UPDATE footwear SET name='$name', brand='$brand', price='$price', stock='$stock', category='$category', image='$imagePath' WHERE id=$id";
    }

    if($conn->query($sql)){
        echo json_encode(["success"=>true]);
    } else {
        echo json_encode(["success"=>false,"error"=>$conn->error]);
    }
    exit();
}

if ($method === "DELETE") {
    $id = $_GET['id'];
    $conn->query("DELETE FROM footwear WHERE id=$id");
    echo json_encode(["success"=>true]);
    exit();
}
?>
