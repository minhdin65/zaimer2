/**
 * CẤU HÌNH REDIRECT - Chỉ dùng nội bộ, KHÔNG commit file này nếu chứa link thật
 * 
 * Để đổi link redirect:
 * 1. Chạy trong Console: btoa("https://doafftracking.tech/zaimer.kz/nuudh/56212")
 * 2. Chia chuỗi base64 thành 5-6 phần, cập nhật vào index.html trong mảng ['phần1','phần2',...]
 * 
 * Link hiện tại (Base64): aHR0cHM6Ly9kb2FmZnRyYWNraW5nLnRlY2gvemFpbWVyLmt6L251dWRoLzU2MjEy
 */

export const REDIRECT_URL = 'https://doafftracking.tech/zaimer.kz/nuudh/56212';
