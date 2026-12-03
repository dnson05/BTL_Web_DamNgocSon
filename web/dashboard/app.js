const load = document.querySelector("#load");
const status = document.querySelector("#status");
const result = document.querySelector("#result");
const money = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" });

load.addEventListener("click", async () => {
    load.disabled = true;
    result.hidden = true;
    status.textContent = "Đang tải dữ liệu…";
    try {
        const response = await fetch("/api/thong-ke");
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        if (!data.ok) throw new Error("API báo lỗi");
        document.querySelector("#total").textContent = money.format(data.tong);
        const groups = Object.entries(data.theoNhom).map(([name, amount]) => {
            const item = document.createElement("li");
            item.textContent = `${name}: ${money.format(amount)}`;
            return item;
        });
        document.querySelector("#groups").replaceChildren(...groups);
        const rows = data.giaoDich.map(({ noiDung, nhom, soTien }) => {
            const row = document.createElement("tr");
            for (const value of [noiDung, nhom, money.format(soTien)]) {
                row.insertCell().textContent = value;
            }
            return row;
        });
        document.querySelector("#rows").replaceChildren(...rows);
        result.hidden = false;
        status.textContent = `Đã tải ${rows.length} giao dịch.`;
    } catch (error) {
        status.textContent = `Không tải được dữ liệu (${error.message}). Hãy thử lại.`;
    } finally {
        load.disabled = false;
    }
});
