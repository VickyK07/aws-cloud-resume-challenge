pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Validate') {
            steps {
                sh '''
                    echo "Checking website files..."

                    test -f index.html
                    test -f style.css
                    test -f script.js

                    echo "All required files are present."
                '''
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                    echo "Deploying website..."

                    rsync -av --delete \
                    --exclude='.git' \
                    ./ /usr/share/nginx/html/

                    echo "Deployment completed."
                '''
            }
        }

        stage('Verify') {
            steps {
                sh '''
                    curl -fsS http://localhost/ > /dev/null
                    echo "Website is responding successfully."
                '''
            }
        }
    }

    post {
        success {
            echo 'CI/CD Pipeline completed successfully!'
        }
        failure {
            echo 'CI/CD Pipeline failed. Check Console Output.'
        }
    }
}
