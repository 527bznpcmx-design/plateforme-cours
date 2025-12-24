<h2>Modifier professeur</h2>

<form method="POST" action="/professeurs/{{ $professeur->id }}">
    @csrf
    @method('PUT')

    <input type="text" name="nom" value="{{ $professeur->nom }}">
    <input type="email" name="email" value="{{ $professeur->email }}">

    <button type="submit">Modifier</button>
</form>
