from rest_framework import viewsets, permissions
from rest_framework.decorators import api_view
from rest_framework.response import Response
from clusters.models import Cluster
from django.contrib.auth import get_user_model
User = get_user_model()
from accounts.models import SavedCourse, CourseShortlist, Notification, AffiliateProfile
from clusterpoints.services import calculate_clusters_anonymous
from institutions.models import Institution, InstitutionType
from courses.models import Course, CourseType
from resources.models import Resource, ResourceCategory, FAQItem, SuccessStory
from mentorship.models import MentorProfile
from payments.models import PaymentFeature


class ClusterSerializer:
    pass


from rest_framework import serializers


class ClusterSer(serializers.ModelSerializer):
    kuccps_number = serializers.IntegerField(read_only=True)

    class Meta:
        model = Cluster
        fields = ['id', 'name', 'slug', 'description', 'number', 'kuccps_number', 'color_code', 'icon']


class InstitutionTypeSer(serializers.ModelSerializer):
    class Meta:
        model = InstitutionType
        fields = ['id', 'name', 'slug', 'description', 'icon', 'color_code']


class InstitutionSer(serializers.ModelSerializer):
    institution_type = InstitutionTypeSer(read_only=True)

    class Meta:
        model = Institution
        fields = ['id', 'name', 'abbreviation', 'slug', 'institution_type']


class CourseTypeSer(serializers.ModelSerializer):
    class Meta:
        model = CourseType
        fields = ['id', 'name', 'slug']


class CourseSer(serializers.ModelSerializer):
    course_type = CourseTypeSer(read_only=True)
    cluster = serializers.StringRelatedField()

    class Meta:
        model = Course
        fields = ['id', 'name', 'slug', 'course_type', 'cluster', 'minimum_mean_grade', 'duration', 'description']


from rest_framework import generics


class ClusterListView(generics.ListAPIView):
    queryset = Cluster.objects.kuccps()
    serializer_class = ClusterSer
    permission_classes = [permissions.AllowAny]


class ClusterDetailView(generics.RetrieveAPIView):
    queryset = Cluster.objects.kuccps()
    serializer_class = ClusterSer
    permission_classes = [permissions.AllowAny]
    lookup_field = 'slug'


class InstitutionTypeListView(generics.ListAPIView):
    queryset = InstitutionType.objects.all()
    serializer_class = InstitutionTypeSer
    permission_classes = [permissions.AllowAny]


class InstitutionListView(generics.ListAPIView):
    queryset = Institution.objects.select_related('institution_type').all()
    serializer_class = InstitutionSer
    permission_classes = [permissions.AllowAny]


class InstitutionDetailView(generics.RetrieveAPIView):
    queryset = Institution.objects.select_related('institution_type').all()
    serializer_class = InstitutionSer
    permission_classes = [permissions.AllowAny]
    lookup_field = 'slug'


from django.db.models import Q

class CourseListView(generics.ListAPIView):
    serializer_class = CourseSer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        qs = Course.objects.select_related('course_type', 'cluster').all()
        q = self.request.query_params.get('q')
        if q:
            qs = qs.filter(Q(name__icontains=q) | Q(description__icontains=q))
        return qs


class CourseDetailView(generics.RetrieveAPIView):
    queryset = Course.objects.select_related('course_type', 'cluster').all()
    serializer_class = CourseSer
    permission_classes = [permissions.AllowAny]
    lookup_field = 'slug'


@api_view(['GET'])
def api_ping(request):
    return Response({'status': 'ok'})



class ResourceCategorySer(serializers.ModelSerializer):
    class Meta:
        model = ResourceCategory
        fields = ['id', 'name', 'slug']


class ResourceSer(serializers.ModelSerializer):
    category = ResourceCategorySer(read_only=True)

    class Meta:
        model = Resource
        fields = ['id', 'title', 'slug', 'category', 'resource_type', 'description', 'is_free']


class ResourceListView(generics.ListAPIView):
    queryset = Resource.objects.select_related('category').all()
    serializer_class = ResourceSer
    permission_classes = [permissions.AllowAny]



class FAQItemSer(serializers.ModelSerializer):
    class Meta:
        model = FAQItem
        fields = ['id', 'question', 'answer', 'category', 'order']


class FAQListView(generics.ListAPIView):
    queryset = FAQItem.objects.filter(is_active=True).order_by('order')
    serializer_class = FAQItemSer
    permission_classes = [permissions.AllowAny]



class SuccessStorySer(serializers.ModelSerializer):
    class Meta:
        model = SuccessStory
        fields = ['id', 'name', 'initials', 'county', 'work_location', 'kcse_grade', 'quote', 'course_name', 'institution', 'pathway', 'year', 'avatar_bg', 'avatar_color']


class SuccessStoryListView(generics.ListAPIView):
    queryset = SuccessStory.objects.filter(is_active=True).order_by('order')
    serializer_class = SuccessStorySer
    permission_classes = [permissions.AllowAny]



class MentorProfileSer(serializers.ModelSerializer):
    user = serializers.StringRelatedField()

    class Meta:
        model = MentorProfile
        fields = ['id', 'user', 'mentor_type', 'headline', 'display_order']


class MentorListView(generics.ListAPIView):
    queryset = MentorProfile.objects.all()
    serializer_class = MentorProfileSer
    permission_classes = [permissions.AllowAny]



class PaymentFeatureSer(serializers.ModelSerializer):
    class Meta:
        model = PaymentFeature
        fields = ['id', 'feature', 'label', 'price', 'is_enabled']


class PaymentFeatureListView(generics.ListAPIView):
    queryset = PaymentFeature.objects.filter(is_enabled=True)
    serializer_class = PaymentFeatureSer
    permission_classes = [permissions.AllowAny]



class SavedCourseSer(serializers.ModelSerializer):
    course = serializers.StringRelatedField()

    class Meta:
        model = SavedCourse
        fields = ['id', 'course', 'saved_at']


class SavedCourseListView(generics.ListAPIView):
    serializer_class = SavedCourseSer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return SavedCourse.objects.filter(user=self.request.user)



class CourseShortlistSer(serializers.ModelSerializer):
    course = serializers.StringRelatedField()

    class Meta:
        model = CourseShortlist
        fields = ['id', 'course', 'rank', 'notes', 'added_at']


class ShortlistListView(generics.ListAPIView):
    serializer_class = CourseShortlistSer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return CourseShortlist.objects.filter(user=self.request.user)



class NotificationSer(serializers.ModelSerializer):
    class Meta:
        model = Notification
        fields = ['id', 'message', 'notif_type', 'is_read', 'link', 'created_at']


class NotificationListView(generics.ListAPIView):
    serializer_class = NotificationSer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Notification.objects.filter(user=self.request.user)



class AffiliateProfileSer(serializers.ModelSerializer):
    user = serializers.StringRelatedField()

    class Meta:
        model = AffiliateProfile
        fields = ['id', 'user', 'is_active', 'commission_rate', 'wallet_balance', 'total_earned']


class AffiliateListView(generics.ListAPIView):
    serializer_class = AffiliateProfileSer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return AffiliateProfile.objects.filter(user=self.request.user)

from rest_framework.views import APIView


class ClusterCalculateView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        named_points = request.data.get('named_points', {})
        results = calculate_clusters_anonymous(named_points)
        out = []
        for r in results:
            out.append({
                'cluster': r.cluster.name,
                'slug': r.cluster.slug,
                'cluster_points': r.cluster_points,
                'core_subject_total': r.core_subject_total,
                'aggregate_total': r.aggregate_total,
            })
        return Response({'results': out})


from rest_framework.permissions import AllowAny
from rest_framework import status


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['email', 'password', 'first_name', 'last_name']

    def create(self, validated_data):
        return User.objects.create_user(**validated_data)


class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]


class MeSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'email', 'first_name', 'last_name']


class MeView(generics.RetrieveAPIView):
    serializer_class = MeSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        return self.request.user
