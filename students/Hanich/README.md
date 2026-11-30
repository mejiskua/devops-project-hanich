# Індивідуальний DevOps-проєкт: Автоматизований CI/CD у хмарі AWS (Hanich)

## Призначення проєкту
Цей проєкт демонструє повний цикл автоматизації розробки та розгортання (CI/CD) вебзастосунку на **Node.js** у хмарному середовищі **Amazon Web Services (AWS)** з використанням підходу **Infrastructure as Code (IaC)** та контейнеризації.

### Стек технологій:
* **Backend:** Node.js (Express)
* **Контейнеризація:** Docker (`node:20-alpine`)
* **Infrastructure as Code:** Terraform (AWS EC2, Security Groups)
* **CI/CD:** GitHub Actions
* **Container Registry:** Docker Hub

## Як працює CI/CD пайплайн
При кожному `git push` у гілку `main` автоматично запускається `.github/workflows/deploy.yml`:
1. **Build & Push (`build-and-push`):** Генерує тег на основі короткого хешу коміту, авторизується в Docker Hub, збирає оптимізований Docker-образ і пушить його з тегами `<commit-sha>` та `latest`.
2. **Provision Infrastructure (`provision-infrastructure`):** Ініціалізує Terraform, створює у регіоні `us-east-1` інстанс AWS EC2 (`t2.micro`, Ubuntu 22.04) з попередньо встановленим Docker та налаштовує Security Group (порти `22` та `3000`). Передає публічний IP сервера далі.
3. **Deploy to EC2 (`deploy-to-ec2`):** Декодує SSH-ключ із секрету `EC2_SSH_KEY_B64`, підключається до EC2, зупиняє старий контейнер (`docker rm -f nodeapp || true`), завантажує новий образ та запускає його на порту `3000`.

## Локальний запуск у Docker
Перейдіть у папку `students/Hanich/` та виконайте:
```bash
docker build -t devops-nodeapp:local .
docker run -d -p 3000:3000 --name test-app devops-nodeapp:local
curl http://localhost:3000/health
```
Зупинка тестового контейнера:
```bash
docker rm -f test-app
```

## Змінні середовища та GitHub Secrets
У налаштуваннях репозиторію (**Settings - Secrets and variables - Actions**) додаються секрети:
* `DOCKER_USERNAME` - логін Docker Hub
* `DOCKER_TOKEN` - Personal Access Token для Docker Hub
* `AWS_ACCESS_KEY_ID` - ключ доступу IAM користувача AWS
* `AWS_SECRET_ACCESS_KEY` - секретний ключ доступу IAM користувача AWS
* `EC2_SSH_KEY_B64` - приватний SSH-ключ (`devops-key.pem`), закодований у Base64

## Інструкція з розгортання (Деплой)
1. Створіть пару ключів у консолі **AWS EC2 - Key Pairs** з назвою `devops-key` та завантажте `devops-key.pem`.
2. Закодуйте ключ у Base64 без переносів рядків (`[Convert]::ToBase64String([IO.File]::ReadAllBytes("devops-key.pem"))` у PowerShell або `base64 -w 0 devops-key.pem` у Linux).
3. Додайте всі 5 секретів у налаштування репозиторію GitHub.
4. Зробіть пуш у гілку `main` та дочекайтеся завершення виконання у вкладці **Actions**.
5. Відкрийте застосунок за адресою `http://<EC2_PUBLIC_IP>:3000`.
