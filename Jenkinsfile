pipeline {
    agent any

    environment {
        IMAGE = "kalpesh7k/shopkart"
    }

    stages {
        stage('Build Image') {
            steps {
                sh 'docker build -t $IMAGE:latest .'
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
                sh '''
                  docker rm -f shopkart || true
                  docker run -d --name shopkart --restart always -p 80:3000 $IMAGE:latest
                '''
            }
        }
    }
}
