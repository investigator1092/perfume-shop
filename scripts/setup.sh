#!/bin/bash

# Perfume Shop Project Setup Script
# This script sets up the development environment

set -e

echo "🚀 Setting up Perfume Shop Project..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if required tools are installed
check_requirements() {
    print_status "Checking system requirements..."
    
    # Check Docker
    if ! command -v docker &> /dev/null; then
        print_error "Docker is not installed. Please install Docker first."
        exit 1
    fi
    
    # Check Docker Compose
    if ! command -v docker-compose &> /dev/null; then
        print_error "Docker Compose is not installed. Please install Docker Compose first."
        exit 1
    fi
    
    # Check Node.js
    if ! command -v node &> /dev/null; then
        print_warning "Node.js is not installed. Frontend development will not work locally."
    else
        NODE_VERSION=$(node --version)
        print_success "Node.js $NODE_VERSION found"
    fi
    
    # Check Python 3.11
    if ! command -v python3.11 &> /dev/null; then
        print_error "Python 3.11 is not installed. Please install Python 3.11 first: brew install python@3.11"
        exit 1
    else
        PYTHON_VERSION=$(python3.11 --version)
        print_success "Python $PYTHON_VERSION found"
    fi
    
    print_success "System requirements check completed"
}

# Create environment file
setup_environment() {
    print_status "Setting up environment variables..."
    
    if [ ! -f .env ]; then
        if [ -f env.example ]; then
            cp env.example .env
            print_success "Environment file created from template"
            print_warning "Please edit .env file with your actual values"
        else
            print_error "env.example file not found"
            exit 1
        fi
    else
        print_warning ".env file already exists"
    fi
}

# Setup frontend
setup_frontend() {
    print_status "Setting up frontend..."
    
    if [ -d "frontend" ]; then
        cd frontend
        
        if [ -f "package.json" ]; then
            print_status "Installing frontend dependencies..."
            npm install
            print_success "Frontend dependencies installed"
        else
            print_error "package.json not found in frontend directory"
        fi
        
        cd ..
    else
        print_error "Frontend directory not found"
    fi
}

# Setup backend
setup_backend() {
    print_status "Setting up backend..."
    
    if [ -d "backend" ]; then
        cd backend
        
        if [ -f "requirements.txt" ]; then
            print_status "Creating Python virtual environment..."
            if [ ! -d "venv" ]; then
                python3.11 -m venv venv
                print_success "Virtual environment created"
            else
                print_warning "Virtual environment already exists"
            fi
            
            print_status "Activating virtual environment and installing dependencies..."
            source venv/bin/activate
            pip install --upgrade pip
            pip install -r requirements.txt
            print_success "Backend dependencies installed"
            
            # Deactivate virtual environment
            deactivate
        else
            print_warning "requirements.txt not found in backend directory - skipping backend setup"
        fi
        
        cd ..
    else
        print_error "Backend directory not found"
    fi
}

# Start Docker services
start_docker() {
    print_status "Starting Docker services..."
    
    # Build and start services
    docker-compose up -d --build
    
    print_success "Docker services started"
    print_status "Services are running on:"
    echo "  - Frontend: http://localhost:3000"
    echo "  - Backend:  http://localhost:8000"
    echo "  - Database: localhost:5432"
    echo "  - Redis:    localhost:6379"
}

# Wait for services to be ready
wait_for_services() {
    print_status "Waiting for services to be ready..."
    
    # Wait for database
    print_status "Waiting for database..."
    until docker-compose exec -T postgres pg_isready -U postgres > /dev/null 2>&1; do
        sleep 2
    done
    print_success "Database is ready"
    
    # Wait for backend (only if it exists)
    if [ -d "backend" ] && [ -f "backend/requirements.txt" ]; then
        print_status "Waiting for backend..."
        until curl -f http://localhost:8000/health > /dev/null 2>&1; do
            sleep 5
        done
        print_success "Backend is ready"
    else
        print_warning "Backend not configured - skipping backend health check"
    fi
    
    # Wait for frontend
    print_status "Waiting for frontend..."
    until curl -f http://localhost:3000 > /dev/null 2>&1; do
        sleep 5
    done
    print_success "Frontend is ready"
}

# Show status
show_status() {
    print_status "Checking service status..."
    
    echo ""
    echo "📊 Service Status:"
    echo "=================="
    
    # Check Docker services
    docker-compose ps
    
    echo ""
    echo "🔗 Service URLs:"
    echo "================"
    echo "Frontend:  http://localhost:3000"
    if [ -d "backend" ] && [ -f "backend/requirements.txt" ]; then
        echo "Backend:   http://localhost:8000"
        echo "API Docs:  http://localhost:8000/docs"
    else
        echo "Backend:   Not configured"
    fi
    echo "Database:  localhost:5432"
    echo "Redis:     localhost:6379"
    
    echo ""
    echo "📝 Next Steps:"
    echo "=============="
    echo "1. Edit .env file with your configuration"
    echo "2. Visit http://localhost:3000 to see the frontend"
    if [ -d "backend" ] && [ -f "backend/requirements.txt" ]; then
        echo "3. Visit http://localhost:8000/docs to see the API documentation"
        echo "4. To run backend locally: cd backend && source venv/bin/activate && uvicorn main:app --reload"
    fi
    echo "5. Run 'docker-compose logs -f' to see service logs"
}

# Main setup function
main() {
    echo "🎯 Perfume Shop Project Setup"
    echo "============================="
    echo ""
    
    check_requirements
    setup_environment
    setup_frontend
    setup_backend
    start_docker
    wait_for_services
    show_status
    
    echo ""
    print_success "🎉 Setup completed successfully!"
    echo ""
    echo "Happy coding! 🚀"
}

# Run main function
main "$@"
