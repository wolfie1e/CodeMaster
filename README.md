# CodeMaster 🚀
**A Containerized Competitive Programming Platform with Microservices Architecture**

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Docker](https://img.shields.io/badge/docker-v24+-blue.svg)
![Node](https://img.shields.io/badge/node-v18%2Fv20-green.svg)
![Status](https://img.shields.io/badge/status-stable-success.svg)

## 📋 Overview
**CodeMaster** is a sophisticated competitive programming platform (similar to LeetCode or HackerRank) designed to automatically judge and evaluate code submissions in real-time. Built as a digital assignment project, it leverages a modern **Microservices Architecture** to ensure scalability, isolation, and consistency.

The platform provides a complete end-to-end solution for:
* Browsing a database of **53 algorithmic problems**.
* Submitting code solutions (Python/Node.js).
* Executing code in a secure, sandboxed environment.
* Comparing outputs against hidden test cases.
* Receiving real-time feedback via WebSockets.

---

## 📑 Table of Contents
- [Features](#-features)
- [Architecture](#-architecture)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Quick Start](#-quick-start)
- [Usage Guide](#-usage-guide)
- [Project Structure](#-project-structure)
- [Troubleshooting](#-troubleshooting)
- [License](#-license)

---

## ✨ Features
* **Microservices Architecture:** Fully containerized using Docker and orchestrated with Docker Compose.
* **Real-Time Evaluation:** Instant feedback on submissions using Socket.IO.
* **Robust Judging Engine:**
    * Isolated code execution environment (Python 3).
    * Support for multiple problem types (Array, String, Class-based).
    * Detailed accuracy calculation and performance metrics.
    * Code similarity analysis.
* **Comprehensive Problem Set:** Pre-seeded with 53 problems ranging from Easy to Hard.
* **Modern UI:** Responsive React frontend (Vite) with a clean, developer-focused interface.
* **Resilience:** Automated health checks, restart policies, and data persistence.

---

## 🏗 Architecture


[Image of Microservices Architecture Diagram]


CodeMaster utilizes a decoupled architecture where services communicate via defined protocols:

1.  **Frontend (Port 5173):** React + Vite user interface for browsing and coding.
2.  **Backend API (Port 5001):** Node.js/Express server handling REST requests and WebSocket connections.
3.  **RabbitMQ (Port 5672/15672):** Message broker queuing submission jobs for asynchronous processing.
4.  **Judge Worker:** Independent worker that consumes jobs, executes code safely, and calculates results.
5.  **MongoDB (Port 27017):** Database persisting problems, users, and submission history.
6.  **Redis (Port 6379):** In-memory cache for performance optimization.

---

## 🛠 Tech Stack

### Frontend
* **Framework:** React 19 + Vite
* **Styling:** TailwindCSS
* **Communication:** Socket.IO Client, Axios

### Backend & Infrastructure
* **API Gateway:** Node.js, Express
* **Database:** MongoDB 7.0
* **Message Broker:** RabbitMQ 3.13
* **Caching:** Redis 7
* **Judge Runtime:** Python 3 (Alpine based)

### DevOps
* **Containerization:** Docker
* **Orchestration:** Docker Compose
* **Automation:** Shell scripts for seeding, testing, and verifying.

---

## 📋 Prerequisites

Before running the project, ensure you have the following installed:
* **Docker Desktop** (must be running)
* **Git**
* **Terminal/Command Line** access

---

## 🚀 Quick Start

### 1. One-Command Deployment
The entire system can be spun up with a single command. This will build all images, start the containers, and automatically seed the database.

```bash
docker-compose down -v && docker-compose up -d --build
