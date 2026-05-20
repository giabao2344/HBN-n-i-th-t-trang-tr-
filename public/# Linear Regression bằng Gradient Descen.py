# Linear Regression bằng Gradient Descent
# Hàm lỗi: Mean Squared Error (MSE)

import numpy as np
import matplotlib.pyplot as plt

# Dữ liệu từ bảng
x = np.array([1, 3, 5, 10, 13], dtype=float)
y = np.array([1, 2, 4, 8, 10], dtype=float)

# Khởi tạo tham số
a = 0.0   # hệ số góc
b = 0.0   # bias

# Learning rate
learning_rate = 0.005

# Số lần lặp
epochs = 1000

n = len(x)

# Gradient Descent
for epoch in range(epochs):

    # Dự đoán
    y_hat = a * x + b

    # Hàm lỗi MSE
    loss = (1 / n) * np.sum((y_hat - y) ** 2)

    # Tính gradient
    da = (2 / n) * np.sum((y_hat - y) * x)
    db = (2 / n) * np.sum(y_hat - y)

    # Cập nhật tham số
    a = a - learning_rate * da
    b = b - learning_rate * db

    # In kết quả mỗi 100 vòng lặp
    if epoch % 100 == 0:
        print(f"Epoch {epoch}: Loss = {loss:.4f}")

# Kết quả cuối
print("\nKết quả sau khi train:")
print("a =", a)
print("b =", b)

# Vẽ biểu đồ
plt.scatter(x, y, label="Data")

# Đường hồi quy
plt.plot(x, a * x + b, label="Regression Line")

plt.xlabel("x")
plt.ylabel("y")
plt.legend()
plt.title("Linear Regression using Gradient Descent")
plt.show()