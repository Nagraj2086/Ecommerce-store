from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(
        write_only=True,
        validators=[validate_password]
    )

    confirm_password = serializers.CharField(
        write_only=True
    )


    class Meta:
        model=User
        fields=[
            'id','username','first_name','last_name','email','password','confirm_password'
        ]
    def validate_email(self,value):
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError('email alerady exits')
        return value

    def validate(self,attrs):
        if attrs['password']!=attrs['confirm_password']:
            raise serializers.ValidationError('password deos nt match')
        return attrs
    def create(self, validated_data):
        validated_data.pop('confirm_password')

        user = User.objects.create_user(
            **validated_data
        )

        return user



class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model=User
        fields=[
            'id',
            'username',
            'first_name',
            'last_name',
            'email',
            'date_joined',
        ]

        read_only_fields=fields