pipeline {
    agent any

    stages {
        stage('Parando los servicios') {
            steps {
                script {
                    echo 'Deteniendo contenedores anteriores...'
                    bat 'docker compose -p SGU-LEGR-10C down || exit 0'
                }
            }
        }

        stage('Borrando imágenes antiguas') {
            steps {
                script {
            echo 'Eliminando imagenes antiguas...'
            bat '''
                @echo off
                for /f "delims=" %%a in ('docker images -q sgu-legr-10c') do (
                    echo Eliminando imagen %%a
                    docker rmi -f %%a || echo Falló al eliminar %%a
                )
                exit /b 0
            '''
        }
            }
        }

        stage('Actualizando código') {
            steps {
                echo 'Descargando la última versión del repositorio...'
                checkout scm
            }
        }

        stage('Creando red y volumen SGU') {
            steps {
                script {
                    echo 'Verificando red y volumen...'
                    bat '''
                        docker network inspect sgu-net || docker network create sgu-net
                        docker volume inspect sgu-volume || docker volume create sgu-volume
                    '''
                }
            }
        }

        stage('Construyendo y levantando contenedores') {
            steps {
                script {
                    echo 'Levantando servicios del proyecto SGU...'
                    bat 'docker compose -p sgu-legr-10c up -d --build'
                }
            }
        }
    }

    post {
        always {
            echo 'Pipeline finalizado.'
        }
        success {
            echo 'Pipeline ejecutado exitosamente.'
        }
        failure {
            echo 'Error al ejecutar el pipeline.'
        }
    }
}
