pipeline {
    agent any

    environment {
        IMAGE = "kalpesh7k/shopkart"
    }

    stages {
        stage('Build Image') {
            steps {
                sh 'docker build --no-cache -t $IMAGE:latest .'
            }
        }

        stage('Push Image') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'dockerhub-creds',
                                 usernameVariable: 'DH_USER', passwordVariable: 'DH_PASS')]) {
                    sh '''
                      echo $DH_PASS | docker login -u $DH_USER --password-stdin
                      docker push $IMAGE:latest
                    '''
                }
            }
        }

        stage('Deploy') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'db-creds',
                                 usernameVariable: 'DB_USER', passwordVariable: 'DB_PASSWORD')]) {
                    sh '''
                      docker rm -f shopkart || true
                      docker compose up -d --force-recreate
                    '''
                }
            }
        }
    }
}