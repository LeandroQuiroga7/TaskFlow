from django.db import models
 
class Tareas(models.Model):
	titulo = models.CharField(max_lenght=100)
	descripcion = models.TextField(blank=True)
	completada = models.BooleanField(default=False)
   			fecha_creacion = models.DateField(auto_now_add=True)
 
	def __str__(self):
    	return self.titulo
